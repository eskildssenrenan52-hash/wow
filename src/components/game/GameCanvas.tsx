
import { useEffect, useRef, useCallback } from 'react'
import type { GameState } from '@/lib/game/types'
import type { TileType } from '@/lib/game/types'
import { drawTile, drawCharacter, drawMonster, drawMinion, drawProjectile, drawAreaEffect, ANIMATED_TILES } from '@/lib/game/sprites'

const TILE = 32

interface Props {
  gameState: GameState
  onCanvasClick: (worldX: number, worldY: number) => void
}

export default function GameCanvas({ gameState, onCanvasClick }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  // Per-tile-type sprite cache (32x32 each). Built lazily and reused across maps
  // so we never allocate a giant full-map canvas — this keeps memory low and lets
  // very large biomes render fast by only drawing the visible window each frame.
  const spriteCacheRef = useRef<Map<TileType, HTMLCanvasElement>>(new Map())

  const getTileSprite = useCallback((type: TileType): HTMLCanvasElement => {
    const cache = spriteCacheRef.current
    let spr = cache.get(type)
    if (!spr) {
      spr = document.createElement('canvas')
      spr.width = TILE
      spr.height = TILE
      const sctx = spr.getContext('2d')
      if (sctx) drawTile(sctx, type, 0, 0, 0)
      cache.set(type, spr)
    }
    return spr
  }, [])

  const render = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { currentMap, player, camera, tick, damageNumbers, particles, minions, projectiles, areaEffects } = gameState
    if (!currentMap || !player) return

    // Clear
    ctx.fillStyle = '#080a0e'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.save()
    ctx.translate(-camera.x, -camera.y)

    // ── Render only the visible tile window ───────────────────────────────────
    // Static tiles are blitted from a small per-type sprite cache; animated tiles
    // are drawn live (only the on-screen ones), so cost is bounded by the viewport
    // regardless of how large the map is.
    const tx0 = Math.max(0, Math.floor(camera.x / TILE))
    const ty0 = Math.max(0, Math.floor(camera.y / TILE))
    const tx1 = Math.min(currentMap.width - 1, Math.ceil((camera.x + canvas.width) / TILE))
    const ty1 = Math.min(currentMap.height - 1, Math.ceil((camera.y + canvas.height) / TILE))
    for (let ty = ty0; ty <= ty1; ty++) {
      const row = currentMap.tiles[ty]
      if (!row) continue
      for (let tx = tx0; tx <= tx1; tx++) {
        const tile = row[tx]
        if (!tile) continue
        const dx = tx * TILE
        const dy = ty * TILE
        if (ANIMATED_TILES.has(tile.type)) {
          drawTile(ctx, tile.type, dx, dy, tick)
        } else {
          ctx.drawImage(getTileSprite(tile.type), dx, dy)
        }
      }
    }

    // ── Render monsters ───────────────────────────────────────────────────────
    for (const monster of currentMap.monsters) {
      if (monster.isDead && monster.deathTimer <= 0) continue
      const mx = monster.position.x
      const my = monster.position.y

      // Cull off-screen
      if (
        mx + 64 < camera.x || mx > camera.x + canvas.width ||
        my + 64 < camera.y || my > camera.y + canvas.height
      ) continue

      const alpha = monster.isDead ? Math.max(0, monster.deathTimer / 80) : 1
      ctx.globalAlpha = alpha

      drawMonster(ctx, monster.type, monster.direction, monster.isMoving, monster.isAttacking, monster.animFrame, mx, my, 1)

      // Health bar (only if damaged)
      if (!monster.isDead && monster.hp < monster.maxHp) {
        const barW = 32
        const barH = 4
        const bx = mx
        const by = my - 10
        ctx.fillStyle = 'rgba(0,0,0,0.7)'
        ctx.fillRect(bx - 1, by - 1, barW + 2, barH + 2)
        ctx.fillStyle = '#3a0000'
        ctx.fillRect(bx, by, barW, barH)
        ctx.fillStyle = '#e03030'
        ctx.fillRect(bx, by, Math.round(barW * (monster.hp / monster.maxHp)), barH)
        ctx.fillStyle = 'rgba(255,80,80,0.5)'
        ctx.fillRect(bx, by, 3, barH)
      }

      // Name tag (on hover)
      if (gameState.hoveredMonster?.id === monster.id && !monster.isDead) {
        ctx.fillStyle = 'rgba(0,0,0,0.75)'
        ctx.fillRect(mx - 20, my - 26, 72, 14)
        ctx.fillStyle = '#e8d9b5'
        ctx.font = '10px monospace'
        ctx.textAlign = 'center'
        ctx.fillText(`${monster.name} Lv${monster.level}`, mx + 16, my - 15)
        ctx.textAlign = 'left'
      }

      // Status effects on monster
      if (monster.statusEffects && monster.statusEffects.length > 0 && !monster.isDead) {
        const effectWidth = 14
        const totalWidth = monster.statusEffects.length * effectWidth
        let ex = mx + 16 - totalWidth / 2
        const ey = my - 34
        for (const effect of monster.statusEffects) {
          const lifeRatio = effect.duration / (effect.tickInterval * 3)
          ctx.fillStyle = `${effect.color}40`
          ctx.fillRect(ex, ey, effectWidth - 2, effectWidth - 2)
          ctx.strokeStyle = `${effect.color}80`
          ctx.lineWidth = 1
          ctx.strokeRect(ex, ey, effectWidth - 2, effectWidth - 2)
          ctx.fillStyle = effect.color
          ctx.font = '8px monospace'
          ctx.textAlign = 'center'
          ctx.fillText(effect.icon, ex + (effectWidth - 2) / 2, ey + 9)
          // Duration bar
          ctx.fillStyle = 'rgba(0,0,0,0.5)'
          ctx.fillRect(ex, ey + effectWidth - 2, effectWidth - 2, 2)
          ctx.fillStyle = effect.color
          ctx.fillRect(ex, ey + effectWidth - 2, (effectWidth - 2) * lifeRatio, 2)
          ex += effectWidth
        }
        ctx.textAlign = 'left'
      }

      ctx.globalAlpha = 1
    }

    // ── Render minions ──────────────────────────────────────────────────────
    for (const minion of minions) {
      const mx = minion.position.x
      const my = minion.position.y
      if (
        mx + 64 < camera.x || mx > camera.x + canvas.width ||
        my + 64 < camera.y || my > camera.y + canvas.height
      ) continue

      // Esmaece quando perto de expirar
      ctx.globalAlpha = minion.lifespan < 120 ? Math.max(0.3, (minion.lifespan % 30) / 30) : 1
      drawMinion(ctx, minion.type, minion.direction, minion.isMoving, minion.isAttacking, minion.animFrame, mx, my, 0.85)
      ctx.globalAlpha = 1

      // Barra de vida do minion
      if (minion.hp < minion.maxHp) {
        const barW = 24
        ctx.fillStyle = 'rgba(0,0,0,0.7)'
        ctx.fillRect(mx + 2, my - 6, barW + 2, 4)
        ctx.fillStyle = '#80ff90'
        ctx.fillRect(mx + 3, my - 5, Math.round(barW * (minion.hp / minion.maxHp)), 2)
      }
    }

    // ── Render player ─────────────────────────────────────────────────────────
    const px = player.position.x
    const py = player.position.y

    // Player shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)'
    ctx.beginPath()
    ctx.ellipse(px + 16, py + 30, 10, 4, 0, 0, Math.PI * 2)
    ctx.fill()

    drawCharacter(
      ctx,
      player.class,
      player.direction,
      player.isMoving,
      player.isAttacking,
      tick,
      px, py,
      1,
    )

    // Player name tag
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.fillRect(px - 14, py - 20, 60, 13)
    ctx.fillStyle = '#f0c040'
    ctx.font = 'bold 10px monospace'
    ctx.textAlign = 'center'
    ctx.fillText(player.name, px + 16, py - 9)
    ctx.textAlign = 'left'

    // ── Area effects (atras dos projeteis) ─────────────────────────────────────
    for (const fx of areaEffects) {
      drawAreaEffect(ctx, fx)
    }

    // ── Projectiles ─────────────────────────────────────────────────────────────
    for (const proj of projectiles) {
      if (
        proj.x + 32 < camera.x || proj.x > camera.x + canvas.width ||
        proj.y + 32 < camera.y || proj.y > camera.y + canvas.height
      ) continue
      drawProjectile(ctx, proj, tick)
    }

    // ── Particles ─────────────────────────────────────────────────────────────
    for (const p of particles) {
      const lifeRatio = p.life / p.maxLife
      ctx.globalAlpha = lifeRatio
      ctx.fillStyle = p.color
      ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size)
    }
    ctx.globalAlpha = 1

    // ── Damage numbers ────────────────────────────────────────────────────────
    for (const d of damageNumbers) {
      const lifeRatio = d.timer / 60
      const floatY = (1 - lifeRatio) * 30
      ctx.globalAlpha = lifeRatio

      let color = '#ffffff'
      let fontSize = 13
      if (d.type === 'crit') { color = '#ffcc00'; fontSize = 17 }
      else if (d.type === 'magic') { color = '#80a0ff' }
      else if (d.type === 'heal') { color = '#40ff80'; fontSize = 14 }
      else if (d.type === 'physical') { color = '#ff6060' }

      ctx.font = `bold ${fontSize}px monospace`
      ctx.strokeStyle = 'rgba(0,0,0,0.8)'
      ctx.lineWidth = 3
      ctx.textAlign = 'center'
      ctx.strokeText(d.type === 'crit' ? `CRIT! ${d.value}` : `${d.value}`, d.x, d.y - floatY)
      ctx.fillStyle = color
      ctx.fillText(d.type === 'crit' ? `CRIT! ${d.value}` : `${d.value}`, d.x, d.y - floatY)
      ctx.textAlign = 'left'
    }
    ctx.globalAlpha = 1

    ctx.restore()

    // ── Weather overlay (deterministic based on tick to avoid per-frame random) ──
    const weather = gameState._weather ?? 'none'
    const wIntensity = gameState._weatherIntensity ?? 0.5
    if (weather !== 'none') {
      const seed = gameState.tick ?? 0
      if (weather === 'rain' || weather === 'storm') {
        ctx.save()
        ctx.strokeStyle = weather === 'storm' ? 'rgba(180,200,255,0.35)' : 'rgba(120,160,255,0.25)'
        ctx.lineWidth = 1
        const count = Math.floor(50 * wIntensity)
        for (let i = 0; i < count; i++) {
          // deterministic pseudo-random using tick + i
          const h = Math.sin(seed * 0.017 + i * 2.399) * 0.5 + 0.5
          const h2 = Math.sin(seed * 0.013 + i * 1.618) * 0.5 + 0.5
          const rx = h  * canvas.width
          const ry = ((h2 + seed * 0.04 * (1 + i * 0.01)) % 1) * canvas.height
          ctx.beginPath()
          ctx.moveTo(rx, ry)
          ctx.lineTo(rx + 2, ry + 10)
          ctx.stroke()
        }
        ctx.restore()
      } else if (weather === 'snow') {
        ctx.save()
        ctx.fillStyle = 'rgba(220,230,255,0.55)'
        const count = Math.floor(40 * wIntensity)
        for (let i = 0; i < count; i++) {
          const h = Math.sin(seed * 0.011 + i * 2.399) * 0.5 + 0.5
          const h2 = Math.sin(seed * 0.007 + i * 1.618) * 0.5 + 0.5
          const rx = h  * canvas.width
          const ry = ((h2 + seed * 0.02 * (1 + i * 0.01)) % 1) * canvas.height
          ctx.fillRect(rx, ry, 2, 2)
        }
        ctx.restore()
      } else if (weather === 'fog') {
        ctx.save()
        ctx.fillStyle = `rgba(180,190,210,${0.12 * wIntensity})`
        ctx.fillRect(0, 0, canvas.width, canvas.height)
        ctx.restore()
      }
    }

    // ── Time of day tint ───────────────────────────────────────────────────────
    const tod = gameState._timeOfDay ?? 7200
    const hour = (tod / 14400) * 24
    let nightAlpha = 0
    if (hour < 5) nightAlpha = 0.45
    else if (hour < 8) nightAlpha = 0.45 - ((hour - 5) / 3) * 0.45
    else if (hour >= 18 && hour < 21) nightAlpha = ((hour - 18) / 3) * 0.45
    else if (hour >= 21) nightAlpha = 0.45
    if (nightAlpha > 0) {
      ctx.fillStyle = `rgba(10,10,40,${nightAlpha})`
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    if (hour >= 5.5 && hour < 8.5) {
      ctx.fillStyle = `rgba(255,120,40,${0.12 * Math.sin(((hour - 5.5) / 3) * Math.PI)})`
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    // ── Map name overlay ────────────────────────────────────────────────────────
    if (tick < 180) {
      const fade = Math.min(1, tick / 40) * (1 - Math.max(0, (tick - 140) / 40))
      ctx.globalAlpha = fade
      ctx.fillStyle = 'rgba(0,0,0,0.55)'
      const tw = 300
      ctx.fillRect(canvas.width / 2 - tw / 2, canvas.height / 2 - 32, tw, 52)
      ctx.fillStyle = '#f0c040'
      ctx.font = 'bold 20px serif'
      ctx.textAlign = 'center'
      ctx.fillText(currentMap.name, canvas.width / 2, canvas.height / 2 - 6)
      ctx.fillStyle = '#8090b0'
      ctx.font = '12px monospace'
      ctx.fillText(`Lv. ${player.level} — ${player.name}`, canvas.width / 2, canvas.height / 2 + 16)
      ctx.textAlign = 'left'
      ctx.globalAlpha = 1
    }

    // ── Level-up flash ────────────────────────────────────────────────────────
    const lvlFlash = (gameState as any)._levelUpFlash ?? 0
    if (lvlFlash > 0) {
      const a = Math.min(0.45, lvlFlash / 30)
      ctx.fillStyle = `rgba(80,200,255,${a})`
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.fillStyle = `rgba(200,255,255,${a * 0.5})`
      ctx.fillRect(canvas.width / 2 - 200, canvas.height / 2 - 28, 400, 56)
      ctx.fillStyle = `rgba(255,255,200,${Math.min(1, lvlFlash / 20)})`
      ctx.font = 'bold 26px serif'
      ctx.textAlign = 'center'
      ctx.fillText(`⭐ NÍVEL ${player.level}!`, canvas.width / 2, canvas.height / 2 + 9)
      ctx.textAlign = 'left'
    }

    // ── Teleport mode cursor hint ─────────────────────────────────────────────
    if ((gameState as any)._devMode) {
      ctx.fillStyle = 'rgba(160,64,255,0.12)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [gameState, getTileSprite])

  useEffect(() => {
    render()
  }, [render])

  const handleClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const cx = (e.clientX - rect.left) * scaleX
    const cy = (e.clientY - rect.top) * scaleY
    const worldX = cx + gameState.camera.x
    const worldY = cy + gameState.camera.y
    onCanvasClick(worldX, worldY)
  }, [gameState.camera, onCanvasClick])

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const cx = (e.clientX - rect.left) * scaleX
    const cy = (e.clientY - rect.top) * scaleY
    const worldX = cx + gameState.camera.x
    const worldY = cy + gameState.camera.y

    // Update cursor for monsters
    const { currentMap } = gameState
    if (currentMap) {
      const hovered = currentMap.monsters.find(m => {
        if (m.isDead) return false
        return worldX >= m.position.x && worldX <= m.position.x + 32 &&
               worldY >= m.position.y && worldY <= m.position.y + 32
      })
      canvas.style.cursor = hovered ? 'crosshair' : 'default'
    }
  }, [gameState])

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={540}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      className="block w-full h-full"
      style={{ imageRendering: 'pixelated' }}
    />
  )
}
