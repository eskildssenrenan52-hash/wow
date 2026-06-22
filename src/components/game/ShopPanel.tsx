import { useState } from 'react'
import type { Player } from '@/lib/game/types'
import { ITEMS } from '@/lib/game/data'
import { buyItem, sellItem } from '@/lib/game/npcs'
import { playSfx } from '@/lib/game/audio'
import { Overlay, ModalHeader, ModalFooter } from './QuestPanel'

const RARITY_COLORS: Record<string, string> = {
  common: '#8a9ab0', uncommon: '#40cc60', rare: '#4080ff', epic: '#c040ff', legendary: '#ff8c00',
}
const RARITY_LABELS: Record<string, string> = {
  common: 'Comum', uncommon: 'Incomum', rare: 'Raro', epic: 'Épico', legendary: 'Lendário',
}

const SHOP_ITEMS = [
  // Consumables
  { itemId: 'small_potion',  price: 25    },
  { itemId: 'potion',        price: 60    },
  { itemId: 'great_potion',  price: 150   },
  { itemId: 'mana_potion',   price: 35    },
  // Common gear
  { itemId: 'iron_sword',    price: 100   },
  { itemId: 'iron_bow',      price: 120   },
  { itemId: 'iron_staff',    price: 130   },
  { itemId: 'leather_armor', price: 80    },
  { itemId: 'leather_helmet',price: 50    },
  { itemId: 'leather_boots', price: 50    },
  { itemId: 'copper_ring',   price: 60    },
  // Uncommon/Rare gear
  { itemId: 'steel_sword',   price: 350   },
  { itemId: 'chainmail',     price: 280   },
  { itemId: 'iron_helmet',   price: 180   },
  { itemId: 'iron_boots',    price: 150   },
  { itemId: 'magic_ring',    price: 320   },
  { itemId: 'swift_boots',   price: 800   },
  { itemId: 'power_ring',    price: 1500  },
  // Epic gear
  { itemId: 'titan_armor',   price: 5000  },
  { itemId: 'titan_helmet',  price: 4000  },
  { itemId: 'treant_ring',   price: 8000  },
  { itemId: 'crystal_helm',  price: 10000 },
  { itemId: 'vampire_cloak', price: 12000 },
  // Legendary gear
  { itemId: 'void_blade',    price: 25000 },
  { itemId: 'ancient_bow',   price: 26000 },
  { itemId: 'soul_staff',    price: 28000 },
  { itemId: 'abyss_armor',   price: 30000 },
]

interface Props {
  player: Player
  onClose: () => void
  onPlayerUpdate: (player: Player) => void
}

export default function ShopPanel({ player, onClose, onPlayerUpdate }: Props) {
  const [tab, setTab]       = useState<'buy' | 'sell'>('buy')
  const [msg, setMsg]       = useState('')
  const [msgOk, setMsgOk]   = useState(false)
  const [hoverId, setHover] = useState<string | null>(null)

  const handleBuy = (itemId: string, price: number) => {
    const res = buyItem(player, itemId, price)
    if (res.success) { onPlayerUpdate(res.player); playSfx('item_drop'); setMsgOk(true)  }
    else             { setMsgOk(false) }
    setMsg(res.message)
  }

  const handleSell = (slotIdx: number) => {
    const res = sellItem(player, slotIdx)
    if (res.success) { onPlayerUpdate(res.player); playSfx('item_drop'); setMsgOk(true)  }
    else             { setMsgOk(false) }
    setMsg(res.message)
  }

  const TabBtn = ({ id, label }: { id: 'buy' | 'sell'; label: string }) => (
    <button
      onClick={() => setTab(id)}
      style={{
        padding: '6px 20px', borderRadius: 7, fontSize: 11, fontWeight: 700, fontFamily: 'monospace', cursor: 'pointer',
        background: tab === id ? 'rgba(180,130,20,0.18)' : 'rgba(8,10,18,0.6)',
        border:     tab === id ? '1.5px solid rgba(200,150,30,0.6)' : '1px solid rgba(36,50,80,0.5)',
        color:      tab === id ? '#d0a030' : '#3a5070',
        transition: 'all 0.15s',
      }}
    >{label}</button>
  )

  return (
    <Overlay onBgClick={onClose}>
      <div style={{ width: 620, maxHeight: '84vh', display: 'flex', flexDirection: 'column', background: 'rgba(6,8,18,0.98)', border: '1.5px solid rgba(40,56,100,0.7)', borderRadius: 12, overflow: 'hidden', boxShadow: '0 8px 48px rgba(0,0,0,0.8)' }}>
        <ModalHeader
          title="LOJA DO MERCADOR"
          subtitle={`⬡ ${player.gold.toLocaleString()} ouro`}
          accent="#d0a030"
          onClose={onClose}
        />

        {/* Tabs */}
        <div style={{ padding: '8px 16px', background: 'rgba(6,8,14,0.8)', borderBottom: '1px solid rgba(24,34,60,0.6)', display: 'flex', gap: 8 }}>
          <TabBtn id="buy"  label="Comprar" />
          <TabBtn id="sell" label="Vender"  />
        </div>

        {/* Status message */}
        {msg && (
          <div style={{ padding: '5px 16px', background: msgOk ? 'rgba(8,28,8,0.9)' : 'rgba(28,8,8,0.9)', color: msgOk ? '#30c050' : '#c03030', fontSize: 11, fontFamily: 'monospace', borderBottom: `1px solid ${msgOk ? '#102010' : '#280808'}` }}>
            {msg}
          </div>
        )}

        {/* Body */}
        <div style={{ overflowY: 'auto', padding: '12px 16px', flex: 1 }}>
          {tab === 'buy' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 }}>
              {SHOP_ITEMS.map(({ itemId, price }) => {
                const item     = ITEMS[itemId]
                if (!item) return null
                const canAfford = player.gold >= price
                const rc        = RARITY_COLORS[item.rarity]
                const isHov     = hoverId === itemId
                return (
                  <button
                    key={itemId}
                    onClick={() => canAfford && handleBuy(itemId, price)}
                    onMouseEnter={() => setHover(itemId)}
                    onMouseLeave={() => setHover(null)}
                    style={{
                      background: isHov && canAfford ? `${rc}12` : 'rgba(8,10,20,0.7)',
                      border: `1px solid ${isHov && canAfford ? rc + '60' : rc + '28'}`,
                      borderRadius: 8, padding: '9px 10px', textAlign: 'left',
                      cursor: canAfford ? 'pointer' : 'not-allowed',
                      opacity: canAfford ? 1 : 0.45,
                      transition: 'all 0.12s',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 4 }}>
                      <span style={{ fontSize: 22 }}>{item.icon}</span>
                      <div>
                        <div style={{ color: rc, fontWeight: 700, fontSize: 11, fontFamily: 'monospace' }}>{item.name}</div>
                        <div style={{ color: rc + '70', fontSize: 8, fontFamily: 'monospace', textTransform: 'uppercase' }}>{RARITY_LABELS[item.rarity]}</div>
                      </div>
                    </div>
                    <div style={{ color: canAfford ? '#c09020' : '#803020', fontSize: 11, fontFamily: 'monospace', fontWeight: 700 }}>
                      ⬡ {price.toLocaleString()}
                    </div>
                  </button>
                )
              })}
            </div>
          ) : (
            <div>
              <div style={{ color: '#2a4060', fontSize: 9, fontFamily: 'monospace', letterSpacing: '0.1em', marginBottom: 8 }}>
                SEUS ITENS — clique para vender
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: 5 }}>
                {player.inventory.map((item, idx) => {
                  const rc = item ? RARITY_COLORS[item.rarity] : undefined
                  return (
                    <button
                      key={idx}
                      onClick={() => item && handleSell(idx)}
                      style={{
                        width: '100%', aspectRatio: '1', borderRadius: 7, fontSize: 18,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        background: item ? 'rgba(8,12,24,0.8)' : 'rgba(6,8,14,0.4)',
                        border: item ? `1px solid ${rc}50` : '1px solid rgba(14,20,34,0.5)',
                        cursor: item ? 'pointer' : 'default',
                        position: 'relative',
                        transition: 'all 0.12s',
                      }}
                      onMouseEnter={e => { if (item) e.currentTarget.style.background = `${rc}18` }}
                      onMouseLeave={e => { if (item) e.currentTarget.style.background = 'rgba(8,12,24,0.8)' }}
                    >
                      {item && (
                        <>
                          <span>{item.icon}</span>
                          {item.stackable && (item.quantity ?? 0) > 1 && (
                            <span style={{ position: 'absolute', bottom: 2, right: 3, fontSize: 8, color: '#8090a0', fontFamily: 'monospace', fontWeight: 700 }}>{item.quantity}</span>
                          )}
                        </>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        <ModalFooter hint="[B] fechar" />
      </div>
    </Overlay>
  )
}
