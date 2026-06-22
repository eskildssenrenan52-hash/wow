import { useEffect, useRef } from 'react'
import type { GameState } from '@/lib/game/types'
import { Overlay } from './QuestPanel'

interface WorldNode {
  id: string
  name: string
  x: number
  y: number
  color: string
  minLevel: number
  connections: string[]
  unlocks?: string[]
}

const WORLD_MAPS: WorldNode[] = [
  { id: 'city',       name: 'Cidade de Valor',    x: 400, y: 300, color: '#4a8fd4', minLevel: 1,  connections: ['forest', 'deepforest', 'beach1', 'fungal1', 'canyon1'] },
  { id: 'forest',     name: 'Floresta das Sombras', x: 280, y: 180, color: '#3a9b3a', minLevel: 1,  connections: ['city', 'dungeon', 'deepforest'] },
  { id: 'deepforest', name: 'Floresta Antiga',    x: 510, y: 180, color: '#1a6b2a', minLevel: 10, connections: ['city', 'forest', 'swamp'] },
  { id: 'dungeon',    name: 'Masmorra das Trevas', x: 180, y: 120, color: '#8b4513', minLevel: 5,  connections: ['forest', 'tundra'] },
  { id: 'tundra',     name: 'Tundra Congelada',   x: 100, y: 60,  color: '#70c0e0', minLevel: 12, connections: ['dungeon', 'abyss'] },
  { id: 'desert',     name: 'Deserto das Chamas', x: 600, y: 120, color: '#d4a020', minLevel: 8,  connections: ['deepforest', 'swamp', 'volcano'] },
  { id: 'swamp',      name: 'Pântano Amaldiçoado', x: 650, y: 220, color: '#5a8a20', minLevel: 15, connections: ['deepforest', 'desert', 'volcano'] },
  { id: 'volcano',    name: 'Vulcão Infernal',    x: 720, y: 100, color: '#e05020', minLevel: 18, connections: ['desert', 'swamp', 'abyss'] },
  { id: 'abyss',      name: 'Abismo Eterno',      x: 160, y: 30,  color: '#9020c0', minLevel: 22, connections: ['tundra', 'volcano', 'crystal1'] },
  // Crystal Cave (3 floors)
  { id: 'crystal1',   name: 'Caverna Cristal 1',  x: 340, y: 450, color: '#40c0e0', minLevel: 18, connections: ['abyss', 'crystal2'] },
  { id: 'crystal2',   name: 'Caverna Cristal 2',  x: 290, y: 490, color: '#20a0d0', minLevel: 24, connections: ['crystal1', 'crystal3'] },
  { id: 'crystal3',   name: 'Caverna Cristal 3',  x: 240, y: 460, color: '#1080c0', minLevel: 30, connections: ['crystal2'] },
  // Haunted Ruins (3 floors)
  { id: 'haunted1',   name: 'Ruínas Amaldiçoadas 1', x: 510, y: 440, color: '#c04060', minLevel: 20, connections: ['swamp', 'haunted2'] },
  { id: 'haunted2',   name: 'Ruínas Amaldiçoadas 2', x: 560, y: 480, color: '#902040', minLevel: 28, connections: ['haunted1', 'haunted3'] },
  { id: 'haunted3',   name: 'Ruínas Amaldiçoadas 3', x: 610, y: 450, color: '#600020', minLevel: 35, connections: ['haunted2'] },
  // Sky Realm (3 floors)
  { id: 'sky1',       name: 'Reino Celestial 1',  x: 400, y: 380, color: '#e0d060', minLevel: 22, connections: ['volcano', 'sky2'] },
  { id: 'sky2',       name: 'Reino Celestial 2',  x: 450, y: 420, color: '#c0b030', minLevel: 30, connections: ['sky1', 'sky3'] },
  { id: 'sky3',       name: 'Reino Celestial 3',  x: 480, y: 390, color: '#a09020', minLevel: 40, connections: ['sky2'] },
  // Praia Dourada (4 andares) — litoral a oeste da cidade
  { id: 'beach1',     name: 'Praia Dourada I',    x: 230, y: 320, color: '#e8c860', minLevel: 3,  connections: ['city', 'beach2'] },
  { id: 'beach2',     name: 'Praia Dourada II',   x: 165, y: 350, color: '#d8b850', minLevel: 6,  connections: ['beach1', 'beach3'] },
  { id: 'beach3',     name: 'Praia Dourada III',  x: 110, y: 320, color: '#c8a840', minLevel: 9,  connections: ['beach2', 'beach4'] },
  { id: 'beach4',     name: 'Ilha do Tesouro',    x: 70,  y: 370, color: '#b89830', minLevel: 12, connections: ['beach3'] },
  // Cavernas Fúngicas (4 andares) — grutas ao norte da cidade
  { id: 'fungal1',    name: 'Cavernas Fúngicas I',   x: 360, y: 250, color: '#5ad0a0', minLevel: 6,  connections: ['city', 'forest', 'fungal2'] },
  { id: 'fungal2',    name: 'Cavernas Fúngicas II',  x: 330, y: 350, color: '#48b888', minLevel: 9,  connections: ['fungal1', 'fungal3'] },
  { id: 'fungal3',    name: 'Cavernas Fúngicas III', x: 290, y: 410, color: '#38a070', minLevel: 12, connections: ['fungal2', 'fungal4'] },
  { id: 'fungal4',    name: 'Coração do Fungo',      x: 350, y: 460, color: '#288858', minLevel: 15, connections: ['fungal3'] },
  // Cânion Carmesim (4 andares) — desfiladeiros a leste da cidade
  { id: 'canyon1',    name: 'Cânion Carmesim I',   x: 630, y: 300, color: '#d06038', minLevel: 10, connections: ['city', 'desert', 'canyon2'] },
  { id: 'canyon2',    name: 'Cânion Carmesim II',  x: 685, y: 335, color: '#b85030', minLevel: 13, connections: ['canyon1', 'canyon3'] },
  { id: 'canyon3',    name: 'Cânion Carmesim III', x: 715, y: 390, color: '#a04428', minLevel: 16, connections: ['canyon2', 'canyon4'] },
  { id: 'canyon4',    name: 'Coração do Cânion',   x: 665, y: 430, color: '#883820', minLevel: 20, connections: ['canyon3'] },
]

interface Props {
  gameState: GameState
  onClose: () => void
  onChangeMap: (mapId: string) => void
}

export default function WorldMap({ gameState, onClose, onChangeMap }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const currentMapId = gameState.currentMap?.id ?? 'city'
  const playerLevel = gameState.player?.level ?? 1
  const tick = gameState.tick

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const W = canvas.width
    const H = canvas.height

    ctx.fillStyle = '#04060f'
    ctx.fillRect(0, 0, W, H)

    // Starfield
    const seed = (n: number) => (Math.sin(n * 127.1) * 43758.5453) % 1
    for (let i = 0; i < 250; i++) {
      const sx = Math.abs(seed(i * 3.1)) * W
      const sy = Math.abs(seed(i * 7.9)) * H
      const brightness = 0.4 + Math.abs(seed(i * 13.7)) * 0.6
      const pulse = Math.sin(tick * 0.03 + i) * 0.3 + 0.7
      ctx.fillStyle = `rgba(255,255,255,${brightness * pulse * 0.6})`
      ctx.fillRect(sx, sy, 1.5, 1.5)
    }

    // Nebula background
    const nebula = ctx.createRadialGradient(W * 0.4, H * 0.5, 0, W * 0.4, H * 0.5, W * 0.6)
    nebula.addColorStop(0, 'rgba(30,10,60,0.25)')
    nebula.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = nebula
    ctx.fillRect(0, 0, W, H)

    // Draw connections
    for (const node of WORLD_MAPS) {
      for (const connId of node.connections) {
        const conn = WORLD_MAPS.find(n => n.id === connId)
        if (!conn || conn.x < node.x) continue
        const locked = node.minLevel > playerLevel || conn.minLevel > playerLevel
        ctx.strokeStyle = locked ? 'rgba(80,80,80,0.35)' : 'rgba(120,140,180,0.5)'
        ctx.lineWidth = locked ? 1 : 2
        ctx.setLineDash([6, 6])
        ctx.beginPath()
        ctx.moveTo(node.x, node.y)
        ctx.lineTo(conn.x, conn.y)
        ctx.stroke()
      }
    }
    ctx.setLineDash([])

    // Draw nodes
    for (const node of WORLD_MAPS) {
      const isCurrent = node.id === currentMapId
      const locked = node.minLevel > playerLevel
      const isHovered = false

      const radius = isCurrent ? 26 : 20
      const pulse = isCurrent ? 1 + Math.sin(tick * 0.08) * 0.15 : 1
      const r = radius * pulse

      // Outer glow
      if (!locked) {
        const grd = ctx.createRadialGradient(node.x, node.y, r * 0.3, node.x, node.y, r * 2.2)
        grd.addColorStop(0, isCurrent ? `${node.color}80` : `${node.color}30`)
        grd.addColorStop(1, 'transparent')
        ctx.fillStyle = grd
        ctx.beginPath()
        ctx.arc(node.x, node.y, r * 2.2, 0, Math.PI * 2)
        ctx.fill()
      }

      // Circle bg
      ctx.beginPath()
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2)
      ctx.fillStyle = locked ? '#1a1a2a' : (isCurrent ? node.color : `${node.color}99`)
      ctx.fill()
      ctx.strokeStyle = locked ? '#444' : (isCurrent ? '#fff' : node.color)
      ctx.lineWidth = isCurrent ? 3 : 1.5
      ctx.stroke()

      // Icon text
      ctx.fillStyle = locked ? '#555' : (isCurrent ? '#fff' : '#ddd')
      ctx.font = `${isCurrent ? 14 : 11}px monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      const icons: Record<string, string> = {
        city: 'C', forest: 'F', deepforest: 'DF', dungeon: 'D',
        tundra: 'T', desert: 'De', swamp: 'P', volcano: 'V', abyss: 'A',
      }
      ctx.fillText(icons[node.id] ?? '?', node.x, node.y)
      ctx.textBaseline = 'alphabetic'

      // Label below
      ctx.fillStyle = locked ? '#666' : (isCurrent ? '#ffd700' : '#c0d0f0')
      ctx.font = `bold ${isCurrent ? 11 : 10}px monospace`
      ctx.fillText(node.name, node.x, node.y + r + 14)

      // Level requirement
      if (locked) {
        ctx.fillStyle = '#ff6060'
        ctx.font = '9px monospace'
        ctx.fillText(`Lv ${node.minLevel}`, node.x, node.y + r + 24)
      } else if (!isCurrent) {
        ctx.fillStyle = '#80b0ff'
        ctx.font = '9px monospace'
        ctx.fillText(`Lv ${node.minLevel}+`, node.x, node.y + r + 24)
      }

      ctx.textAlign = 'left'
    }

    // Title
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.fillRect(20, 12, 200, 28)
    ctx.fillStyle = '#ffd700'
    ctx.font = 'bold 14px monospace'
    ctx.textAlign = 'left'
    ctx.fillText('MAPA MUNDI', 30, 31)

    ctx.fillStyle = '#8090b0'
    ctx.font = '10px monospace'
    ctx.fillText(`Jogador Lv ${playerLevel}  |  ${WORLD_MAPS.find(n=>n.id===currentMapId)?.name ?? '?'}`, 30, 50)

  }, [tick, currentMapId, playerLevel])

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height
    const mx = (e.clientX - rect.left) * scaleX
    const my = (e.clientY - rect.top) * scaleY

    for (const node of WORLD_MAPS) {
      const dx = mx - node.x
      const dy = my - node.y
      if (Math.sqrt(dx * dx + dy * dy) <= 35) {
        if (node.minLevel > playerLevel) return
        if (node.id === currentMapId) { onClose(); return }
        onChangeMap(node.id)
        return
      }
    }
  }

  return (
    <Overlay onBgClick={onClose}>
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', border: '1.5px solid rgba(40,70,140,0.8)', boxShadow: '0 8px 60px rgba(0,0,0,0.85)' }}>
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          onClick={handleClick}
          style={{ display: 'block', cursor: 'pointer' }}
        />
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: 10, right: 14, background: 'rgba(6,8,18,0.85)',
            border: '1px solid rgba(60,80,120,0.5)', color: '#5a7090', borderRadius: 6, padding: '2px 10px',
            cursor: 'pointer', fontSize: 18, lineHeight: '24px', transition: 'color 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.color = '#d0e0ff' }}
          onMouseLeave={e => { e.currentTarget.style.color = '#5a7090' }}
        >×</button>
      </div>
    </Overlay>
  )
}
