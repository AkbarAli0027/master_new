// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   // selectedModifiers: { [groupSku]: { [itemId]: quantity } }
//   // useEffect orqali default tanlovlar yuklanadi (byDefault > 0 bo'lganlar)
//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   // ─── isSpecialCategory — modifier_groups bo'lsa TRUE ──────────────────────
//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   // ─── Faqat "Yasa" combo uchun majburiy tanlash ────────────────────────────
//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   // ─── Modifier guruhlarini parse qilish ───────────────────────────────────
//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       // Guruh darajasidagi cheklovlar
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       // childModifiersHaveMinMaxRestrictions => har item o'z qoidasiga ega
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         // Item darajasidagi cheklovlar
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         // allProducts dan rasmni topish
//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         // Narx: mod.price > 0 bo'lsa ishlatamiz, aks holda 0
//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,       // so'mda (masalan 3000.00)
//           itemMin,               // bu itemdan minimum nechta kerak
//           itemMax,               // bu itemdan maximum nechta bo'ladi
//           itemFree,              // bepul miqdor
//           itemDefault,           // default tanlangan miqdor
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,   // guruhdan jami minimum
//         groupMax,   // guruhdan jami maximum
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   // ─── Default tanlangan modifierlar (byDefault > 0 bo'lsa) ───────────────
//   // Faqat Yasa combo EMAS bo'lganda avtomatik tanlanadi
//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   // ─── Item ochilganda default tanlovlarni yuklash ──────────────────────────
//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   // ─── Guruh uchun tanlangan jami miqdor ───────────────────────────────────
//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   // ─── Item uchun tanlangan miqdor ─────────────────────────────────────────
//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   // ─── Qo'shimcha narx hisoblash ────────────────────────────────────────────
//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree // guruh uchun bepul kvota

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           // Har item o'z bepul kvotasiga ega
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           // Guruh umumiy bepul kvotasidan hisoblaymiz
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ─── isComboReady — faqat Yasa combo uchun tekshiriladi ──────────────────
//   const isComboReady = useMemo(() => {
//     // Yasa combo emas → har doim tayyor (tugma disabled bo'lmaydi)
//     if (!isYasaCombo) return true

//     // Yasa combo → barcha majburiy guruhlar to'ldirilganmi?
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

//   // ─── Modifier tanlash / miqdor o'zgartirish ───────────────────────────────
//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax, forceRadio = false) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//       if (currentQty > 0) {
//         // Bekor qilish
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         // Tanlash
//         if (groupMax === 1 || forceRadio) {
//           // Radio — eskisini olib tashla, faqat yangi tanlangan qoladi
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         } else if (totalInGroup < groupMax && itemMax > 0) {
//           return { ...prev, [groupSku]: { ...groupSel, [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       if (delta > 0) {
//         if (itemMax > 0 && newQty > itemMax) return prev
//         if (groupMax > 1 && totalInGroup >= groupMax) return prev
//       }
//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [])

//   // ─── Cart ─────────────────────────────────────────────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const totalInGroup = getGroupCount(group.sku)
//     const canAdd = group.groupMax === 1
//       ? true
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     const isRadio = group.groupMax === 1 || isYasaCombo

//     // byDefault > 0 — faqat ko'rsatish, bosa/o'zgartirish mumkin emas
//     const isDefault = mod.itemDefault > 0

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax, isYasaCombo)
//           else if (!isSelected && canAdd) handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax, isYasaCombo)
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         {/* Rasm */}
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         {/* Info */}
//         <Box className={cls.modCardInfo}>
//           <Typography className={cls.modCardTitle}>{mod.name}</Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}
//           {!isDefault && (
//             <Typography className={cls.modCardPrice}>
//               {mod.price > 0 ? `+${numberToPrice(String(Math.round(mod.price)))}` : numberToPrice('0')}
//             </Typography>
//           )}
//         </Box>

//         {/* Default — faqat ✓ belgisi, boshqasi yo'q */}
//         {isDefault ? (
//           <div style={{
//             width: 28, height: 28, borderRadius: '50%',
//             background: '#007855', flexShrink: 0,
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//           }}>
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     canAdd && handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   canAdd && handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh progress ko'rsatkichi ─────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const selected = getGroupCount(group.sku)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? `✓ Tanlandi`
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm qotib turadi ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {numberToPrice(String(Math.round(totalPrice)))}
//             </Typography>

//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={isYasaCombo && !isComboReady}
//               >
//                 {isYasaCombo && !isComboReady
//                   ? 'Tanlang...'
//                   : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo uchun ── */}
//         {isSpecialCategory && isYasaCombo && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? numberToPrice(recom.dprice) : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, recom)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }




















































// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narx formatlash ✅ TUZATILDI ─────────────────────────────────────────
// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   // slice(0, -3) olib tashlandi — numberToPrice o'zi to'g'ri formatlaydi
//   return numberToPrice(String(num))
// }

// // ─── Savatga uchish animatsiyasi ───────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ──────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,
//           itemMin,
//           itemMax,
//           itemFree,
//           itemDefault,
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,
//         groupMax,
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   const isComboReady = useMemo(() => {
//     if (!isYasaCombo) return true
//     return modifierGroups.every((group) => {
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           const qty = getItemCount(group.sku, mod.itemId)
//           return qty >= mod.itemMin
//         })
//       } else {
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isYasaCombo])

//   const handleToggleItem = useCallback((groupSku, itemId, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0

//       if (currentQty > 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       } else {
//         if (groupMax === 1) {
//           return { ...prev, [groupSku]: { [itemId]: 1 } }
//         }
//         return prev
//       }
//     })
//   }, [])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }

//       if (delta > 0) {
//         if (isYasaCombo && totalInGroup >= 5) return prev
//         if (!isYasaCombo) {
//           if (itemMax > 0 && newQty > itemMax) return prev
//           if (groupMax > 1 && totalInGroup >= groupMax) return prev
//         }
//       }

//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [isYasaCombo])

//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) {
//           for (let i = 0; i < qty; i++) {
//             dispatch(addToCartAction({
//               id: mod.itemId,
//               title: mod.name,
//               dlvimg: mod.dlvimg,
//               dprice: String(mod.price),
//               parentId: item.id,
//               type: 'modifier',
//             }))
//           }
//         }
//       })
//     })
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ─────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const groupSel = selectedModifiers[group.sku] || {}
//     const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     const canAdd = isYasaCombo
//       ? totalInGroup < 5
//       : group.groupMax === 1
//         ? true
//         : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     const isRadio = group.groupMax === 1 && !isYasaCombo
//     const isDefault = mod.itemDefault > 0

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) {
//             handleToggleItem(group.sku, mod.itemId, group.groupMax, mod.itemMax)
//           } else if (canAdd) {
//             handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//           }
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         <Box
//           className={cls.modCardInfo}
//           style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
//         >
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>
//             {mod.name}
//           </Typography>

//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}

//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>
//               +{formatPrice(mod.price)} 
//             </Typography>
//           )}
//         </Box>

//         {isDefault ? (
//           <div style={{
//             width: 28, height: 28, borderRadius: '50%',
//             background: '#007855', flexShrink: 0,
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//           }}>
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2"
//                 strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     if (canAdd) {
//                       handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                     }
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   if (canAdd) {
//                     handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh sarlavhasi ─────────────────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const selected = Object.values(groupSel).reduce((s, v) => s + v, 0)
//     const isFilled = group.childHasOwn
//       ? group.items.every((m) => getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : selected >= group.groupMin
//     const isRequired = group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {isRequired && !isYasaCombo && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? '✓ Tanlandi'
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {isYasaCombo && (
//             <span className={selected >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
//               {selected}/5 ta
//             </span>
//           )}
//           {!isYasaCombo && !group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {formatPrice(totalPrice)} 
//             </Typography>
//             {extraPrice > 0 && (
//               <Typography className={cls.modalPriceExtra}>
//                 {/* Asosiy: {formatPrice(basePrice)} + {formatPrice(extraPrice)}  */}
//               </Typography>
//             )}
//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${isYasaCombo && !isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={isYasaCombo && !isComboReady}
//               >
//                 {isYasaCombo && !isComboReady
//                   ? 'Tanlang...'
//                   : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi — FAQAT Yasa combo ── */}
//         {isSpecialCategory && isYasaCombo && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b>{' '}
//                       {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>
//                       {recom.title}
//                     </Typography>
//                     {/* ✅ Tavsiya narxi ham to'g'ri formatda */}
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? `${formatPrice(recom.dprice)} ` : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) =>
//                           handleAction(e, addToCartAction, recom)
//                         }>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }
































// ISHLIDIGAN KOD


// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narx formatlash ─────────────────────────────────────────────────────────
// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

// // ─── Savatga uchish animatsiyasi ──────────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         const matched = flatFoods.find((f) =>
//           f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//           f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//           mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         const rawPrice = mod.price && parseFloat(mod.price) > 0
//           ? parseFloat(mod.price)
//           : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,
//           itemMin,
//           itemMax,
//           itemFree,
//           itemDefault,
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,
//         groupMax,
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   const getItemCount = useCallback((groupSku, itemId) => {
//     return (selectedModifiers[groupSku] || {})[itemId] || 0
//   }, [selectedModifiers])

//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   // ✅ TUZATILDI: isComboReady — BARCHA modifier_groups li mahsulotlar uchun
//   // (nafaqat isYasaCombo, Magic Box va boshqa combolar uchun ham)
//   const isComboReady = useMemo(() => {
//     // Agar modifier_groups yo'q bo'lsa — har doim ready
//     if (!isSpecialCategory) return true

//     return modifierGroups.every((group) => {
//       // Default (byDefault) tanlovlar bor guruhlarni o'tkazib yuborish
//       const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
//       if (hasAllDefaults) return true

//       if (group.childHasOwn) {
//         // Har bir mod uchun itemMin tekshiruvi (default bo'lmaganlar uchun)
//         return group.items.every((mod) => {
//           if (mod.itemDefault > 0) return true // default — majburiy emas
//           if (mod.itemMin <= 0) return true     // min yo'q — majburiy emas
//           return getItemCount(group.sku, mod.itemId) >= mod.itemMin
//         })
//       } else {
//         // groupMin bo'lsa — kamida shuncha tanlangan bo'lsin
//         if (group.groupMin <= 0) return true
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isSpecialCategory])

//   // ✅ TUZATILDI: groupMax===1 — radio, isYasaCombo dan mustaqil
//   const handleToggleItem = useCallback((groupSku, itemId) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       if (currentQty > 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       // Radio: oldingi tanlovni o'chir, yangisini qo'y
//       return { ...prev, [groupSku]: { [itemId]: 1 } }
//     })
//   }, [])

//   // ✅ TUZATILDI: isYasaCombo limiti faqat groupMax>1 guruhlarga
//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta

//       if (newQty <= 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }

//       if (delta > 0 && groupMax > 1) {
//         if (isYasaCombo && totalInGroup >= 5) return prev
//         if (!isYasaCombo) {
//           if (itemMax > 0 && newQty > itemMax) return prev
//           if (totalInGroup >= groupMax) return prev
//         }
//       }

//       return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//     })
//   }, [isYasaCombo])

//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   // ✅ TUZATILDI: savatga faqat asosiy mahsulot + totalPrice (modifier narxlari
//   // alohida qo'shilmaydi — barchasi totalPrice ichida)
//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return

//     // Faqat asosiy mahsulotni totalPrice bilan savatga qo'shamiz
//     // Modifierlar alohida dispatch qilinmaydi — narx ichiga kirib ketadi
//     dispatch(addToCartAction({
//       ...item,
//       dprice: String(Math.round(totalPrice)),
//     }))

//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   // ─── Modifier kartochkasi ──────────────────────────────────────────────────
//   const ModifierCard = ({ group, mod }) => {
//     const qty = getItemCount(group.sku, mod.itemId)
//     const isSelected = qty > 0
//     const groupSel = selectedModifiers[group.sku] || {}
//     const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     // ✅ groupMax===1 — doim radio (isYasaCombo dan mustaqil)
//     const isRadio = group.groupMax === 1
//     const isDefault = mod.itemDefault > 0


//     const canAdd = isRadio
//       ? true
//       : isYasaCombo
//         ? totalInGroup < 5
//         : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) {
//             handleToggleItem(group.sku, mod.itemId)
//           } else if (canAdd) {
//             handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//           }
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64} height={64} unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         <Box
//           className={cls.modCardInfo}
//           style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
//         >
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>
//             {mod.name}
//           </Typography>

//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}

//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>
//               +{formatPrice(mod.price)} 
//             </Typography>
//           )}
//         </Box>

//         {isDefault ? (
//           <div style={{
//             width: 28, height: 28, borderRadius: '50%',
//             background: '#007855', flexShrink: 0,
//             display: 'flex', alignItems: 'center', justifyContent: 'center',
//           }}>
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2"
//                 strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     handleChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     if (canAdd) {
//                       handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                     }
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   if (canAdd) {
//                     handleChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }

//   // ─── Guruh sarlavhasi ──────────────────────────────────────────────────────
//   const GroupHeader = ({ group }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const selected = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     // Default tanlovlar bor guruh — har doim "Tanlandi" ko'rsatsin
//     const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)

//     const isFilled = hasAllDefaults || (group.childHasOwn
//       ? group.items.every((m) => m.itemDefault > 0 || m.itemMin <= 0 || getItemCount(group.sku, m.itemId) >= m.itemMin)
//       : group.groupMin <= 0 || selected >= group.groupMin)

//     const isRequired = !hasAllDefaults && (
//       group.groupMin > 0 ||
//       (group.childHasOwn && group.items.some((m) => m.itemMin > 0 && m.itemDefault <= 0))
//     )

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {/* Radio guruh (groupMax===1) */}
//           {group.groupMax === 1 && !hasAllDefaults && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled ? '✓ Tanlandi' : 'Birini tanlang'}
//             </span>
//           )}
//           {/* Default guruh */}
//           {hasAllDefaults && (
//             <span className={`${cls.modBadge} ${cls.modBadgeDone}`}>
//               ✓ Tanlandi
//             </span>
//           )}
//           {/* Yasa combo counter */}
//           {isYasaCombo && group.groupMax > 1 && (
//             <span className={selected >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
//               {selected}/5 ta
//             </span>
//           )}
//           {/* Oddiy required */}
//           {!isYasaCombo && group.groupMax !== 1 && isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? '✓ Tanlandi'
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {/* Max count */}
//           {!isYasaCombo && !group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {formatPrice(totalPrice)} 
//             </Typography>
//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }>
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               // ✅ !isComboReady bo'lsa tugma disabled — barcha combo turlari uchun
//               <button
//                 className={`${cls.productButton} ${!isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={!isComboReady}
//               >
//                 {!isComboReady ? 'Tanlang...' : (btnText[locale]?.addToCart || 'Savatga')}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton onClick={(e) =>
//                 cartItem.quantity === 1
//                   ? handleAction(e, removeFromCartAction, item)
//                   : handleAction(e, reduceCartItemQuantityAction, item)
//               }>
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi ── */}
//         {isSpecialCategory && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 // Default guruhlarni o'tkazib yuborish
//                 const hasAllDefaults = group.items.every((m) => m.itemDefault > 0)
//                 if (hasAllDefaults) return null

//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemDefault <= 0 && m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b>{' '}
//                       {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   if (group.groupMin <= 0) return null
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader group={group} />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard key={mod.itemId} group={group} mod={mod} />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>
//                       {recom.title}
//                     </Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? `${formatPrice(recom.dprice)}` : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton size="small" onClick={(e) =>
//                           inCart.quantity === 1
//                             ? handleAction(e, removeFromCartAction, recom)
//                             : handleAction(e, reduceCartItemQuantityAction, recom)
//                         }>
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) =>
//                           handleAction(e, addToCartAction, recom)
//                         }>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }











// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect, memo } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narx formatlash ─────────────────────────────────────────────────────────
// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

// // ─── Savatga uchish animatsiyasi ──────────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() => requestAnimationFrame(() => {
//     const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//     const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//     clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//     clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//     clone.style.opacity = '0'
//   }))
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── ModifierCard — TASHQARIDA va memo bilan ─────────────────────────────────
// // Faqat shu kartochkaga tegishli state o'zgarganda qayta render bo'ladi
// const ModifierCard = memo(
//   ({ group, mod, selectedModifiers, isYasaCombo, cls, onToggle, onChangeQty }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const qty = groupSel[mod.itemId] || 0
//     const isSelected = qty > 0
//     const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     const isRadio = group.groupMax === 1
//     const isDefault = mod.itemDefault > 0

//     const canAdd = isRadio
//       ? true
//       : isYasaCombo
//         ? totalInGroup < 5
//         : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) {
//             onToggle(group.sku, mod.itemId)
//           } else if (canAdd) {
//             onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//           }
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64}
//               height={64}
//               unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         <Box
//           className={cls.modCardInfo}
//           style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
//         >
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>
//             {mod.name}
//           </Typography>

//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>
//               min: {mod.itemMin} ta
//             </Typography>
//           )}

//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>
//               +{formatPrice(mod.price)} 
//             </Typography>
//           )}
//         </Box>

//         {isDefault ? (
//           <div
//             style={{
//               width: 28,
//               height: 28,
//               borderRadius: '50%',
//               background: '#007855',
//               flexShrink: 0,
//               display: 'flex',
//               alignItems: 'center',
//               justifyContent: 'center',
//             }}
//           >
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path
//                 d="M1 5L5 9L13 1"
//                 stroke="#fff"
//                 strokeWidth="2"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//               />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >
//                   −
//                 </button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     if (canAdd) {
//                       onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                     }
//                   }}
//                 >
//                   +
//                 </button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   if (canAdd) {
//                     onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }
//                 }}
//               >
//                 +
//               </button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   },
//   // ─── Custom comparator: faqat shu kartochkaga tegishli qism o'zgarganda render ───
//   (prev, next) => {
//     const prevGroupSel = prev.selectedModifiers[prev.group.sku] || {}
//     const nextGroupSel = next.selectedModifiers[next.group.sku] || {}

//     const prevQty = prevGroupSel[prev.mod.itemId] || 0
//     const nextQty = nextGroupSel[next.mod.itemId] || 0

//     const prevTotal = Object.values(prevGroupSel).reduce((s, v) => s + v, 0)
//     const nextTotal = Object.values(nextGroupSel).reduce((s, v) => s + v, 0)

//     // Agar qty yoki total o'zgarmasa — render yo'q (true = skip render)
//     return prevQty === nextQty && prevTotal === nextTotal
//   }
// )

// // ─── GroupHeader — memo bilan ─────────────────────────────────────────────────
// const GroupHeader = memo(
//   ({ group, selectedModifiers, isYasaCombo, cls, getItemCount, getGroupCount }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const selected = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)

//     const isFilled =
//       hasAllDefaults ||
//       (group.childHasOwn
//         ? group.items.every(
//           (m) =>
//             m.itemDefault > 0 ||
//             m.itemMin <= 0 ||
//             getItemCount(group.sku, m.itemId) >= m.itemMin
//         )
//         : group.groupMin <= 0 || selected >= group.groupMin)

//     const isRequired =
//       !hasAllDefaults &&
//       (group.groupMin > 0 ||
//         (group.childHasOwn && group.items.some((m) => m.itemMin > 0 && m.itemDefault <= 0)))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {group.groupMax === 1 && !hasAllDefaults && (
//             <span
//               className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}
//             >
//               {isFilled ? '✓ Tanlandi' : 'Birini tanlang'}
//             </span>
//           )}
//           {hasAllDefaults && (
//             <span className={`${cls.modBadge} ${cls.modBadgeDone}`}>✓ Tanlandi</span>
//           )}
//           {isYasaCombo && group.groupMax > 1 && (
//             <span
//               className={
//                 selected >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax
//               }
//             >
//               {selected}/5 ta
//             </span>
//           )}
//           {!isYasaCombo && group.groupMax !== 1 && isRequired && (
//             <span
//               className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}
//             >
//               {isFilled
//                 ? '✓ Tanlandi'
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!isYasaCombo && !group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>
//               {selected}/{group.groupMax} ta
//             </span>
//           )}
//         </Box>
//       </Box>
//     )
//   }
// )

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   const isSpecialCategory = useMemo(() => {
//     return item?.modifier_groups?.length > 0
//   }, [item])

//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return (
//       title.includes('яса') ||
//       title.includes('yasa') ||
//       sku.includes('yasa')
//     )
//   }, [item])

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         const matched = flatFoods.find(
//           (f) =>
//             f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//             f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//             mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         const rawPrice =
//           mod.price && parseFloat(mod.price) > 0 ? parseFloat(mod.price) : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,
//           itemMin,
//           itemMax,
//           itemFree,
//           itemDefault,
//           childHasOwn,
//         }
//       })

//       return {
//         sku: group.sku || group.name,
//         name: group.name,
//         groupMin,
//         groupMax,
//         groupFree,
//         childHasOwn,
//         items,
//       }
//     })
//   }, [item, allProducts])

//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   const getGroupCount = useCallback(
//     (groupSku) => {
//       const g = selectedModifiers[groupSku] || {}
//       return Object.values(g).reduce((s, v) => s + v, 0)
//     },
//     [selectedModifiers]
//   )

//   const getItemCount = useCallback(
//     (groupSku, itemId) => {
//       return (selectedModifiers[groupSku] || {})[itemId] || 0
//     },
//     [selectedModifiers]
//   )

//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree

//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return

//         if (group.childHasOwn) {
//           const paidQty = Math.max(0, qty - mod.itemFree)
//           total += paidQty * mod.price
//         } else {
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           const paidQty = qty - freeForThis
//           total += paidQty * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   const isComboReady = useMemo(() => {
//     if (!isSpecialCategory) return true

//     return modifierGroups.every((group) => {
//       const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
//       if (hasAllDefaults) return true

//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           if (mod.itemDefault > 0) return true
//           if (mod.itemMin <= 0) return true
//           return getItemCount(group.sku, mod.itemId) >= mod.itemMin
//         })
//       } else {
//         if (group.groupMin <= 0) return true
//         const total = getGroupCount(group.sku)
//         return total >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isSpecialCategory])

//   const handleToggleItem = useCallback((groupSku, itemId) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       if (currentQty > 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       return { ...prev, [groupSku]: { [itemId]: 1 } }
//     })
//   }, [])

//   const handleChangeQty = useCallback(
//     (groupSku, itemId, delta, groupMax, itemMax) => {
//       setSelectedModifiers((prev) => {
//         const groupSel = { ...(prev[groupSku] || {}) }
//         const currentQty = groupSel[itemId] || 0
//         const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//         const newQty = currentQty + delta

//         if (newQty <= 0) {
//           const { [itemId]: _, ...rest } = groupSel
//           return { ...prev, [groupSku]: rest }
//         }

//         if (delta > 0 && groupMax > 1) {
//           if (isYasaCombo && totalInGroup >= 5) return prev
//           if (!isYasaCombo) {
//             if (itemMax > 0 && newQty > itemMax) return prev
//             if (totalInGroup >= groupMax) return prev
//           }
//         }

//         return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//       })
//     },
//     [isYasaCombo]
//   )

//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(
//       addToCartAction({
//         ...item,
//         dprice: String(Math.round(totalPrice)),
//       })
//     )
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {formatPrice(totalPrice)} 
//             </Typography>
//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton
//                   onClick={(e) =>
//                     cartItem.quantity === 1
//                       ? handleAction(e, removeFromCartAction, item)
//                       : handleAction(e, reduceCartItemQuantityAction, item)
//                   }
//                 >
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${!isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={!isComboReady}
//               >
//                 {!isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton
//                 onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }
//               >
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, item)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi ── */}
//         {isSpecialCategory && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 const hasAllDefaults = group.items.every((m) => m.itemDefault > 0)
//                 if (hasAllDefaults) return null

//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) =>
//                       m.itemDefault <= 0 &&
//                       m.itemMin > 0 &&
//                       getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b>{' '}
//                       {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   if (group.groupMin <= 0) return null
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader
//                   group={group}
//                   selectedModifiers={selectedModifiers}
//                   isYasaCombo={isYasaCombo}
//                   cls={cls}
//                   getItemCount={getItemCount}
//                   getGroupCount={getGroupCount}
//                 />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard
//                       key={mod.itemId}
//                       group={group}
//                       mod={mod}
//                       selectedModifiers={selectedModifiers}
//                       isYasaCombo={isYasaCombo}
//                       cls={cls}
//                       onToggle={handleToggleItem}
//                       onChangeQty={handleChangeQty}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => {
//                           recomImgEl = el
//                         }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? `${formatPrice(recom.dprice)}` : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton
//                           size="small"
//                           onClick={(e) =>
//                             inCart.quantity === 1
//                               ? handleAction(e, removeFromCartAction, recom)
//                               : handleAction(e, reduceCartItemQuantityAction, recom)
//                           }
//                         >
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton
//                           size="small"
//                           onClick={(e) => handleAction(e, addToCartAction, recom)}
//                         >
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}
//       </Box>
//     </Box>
//   )
// }




















// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect, memo } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narx formatlash ─────────────────────────────────────────────────────────
// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

// // ─── Savatga uchish animatsiyasi ──────────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() =>
//     requestAnimationFrame(() => {
//       const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//       const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//       clone.style.transition =
//         'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//       clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//       clone.style.opacity = '0'
//     })
//   )
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── ModifierCard — memo bilan, faqat o'zi o'zgarganda render ─────────────────
// const ModifierCard = memo(
//   ({ group, mod, selectedModifiers, isYasaCombo, cls, onToggle, onChangeQty }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const qty = groupSel[mod.itemId] || 0
//     const isSelected = qty > 0
//     const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     const isRadio = group.groupMax === 1
//     const isDefault = mod.itemDefault > 0

//     const canAdd = isRadio
//       ? true
//       : isYasaCombo
//       ? totalInGroup < 5
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) {
//             onToggle(group.sku, mod.itemId)
//           } else if (canAdd) {
//             onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//           }
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64}
//               height={64}
//               unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         <Box
//           className={cls.modCardInfo}
//           style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
//         >
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>
//             {mod.name}
//           </Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>min: {mod.itemMin} ta</Typography>
//           )}
//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)} </Typography>
//           )}
//         </Box>

//         {isDefault ? (
//           <div
//             style={{
//               width: 28, height: 28, borderRadius: '50%',
//               background: '#007855', flexShrink: 0,
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//             }}
//           >
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2"
//                 strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   },
//   (prev, next) => {
//     const prevGroupSel = prev.selectedModifiers[prev.group.sku] || {}
//     const nextGroupSel = next.selectedModifiers[next.group.sku] || {}
//     const prevQty = prevGroupSel[prev.mod.itemId] || 0
//     const nextQty = nextGroupSel[next.mod.itemId] || 0
//     const prevTotal = Object.values(prevGroupSel).reduce((s, v) => s + v, 0)
//     const nextTotal = Object.values(nextGroupSel).reduce((s, v) => s + v, 0)
//     return prevQty === nextQty && prevTotal === nextTotal
//   }
// )

// // ─── GroupHeader — memo bilan ─────────────────────────────────────────────────
// const GroupHeader = memo(
//   ({ group, selectedModifiers, isYasaCombo, cls, getItemCount, getGroupCount }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const selected = Object.values(groupSel).reduce((s, v) => s + v, 0)
//     const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)

//     const isFilled =
//       hasAllDefaults ||
//       (group.childHasOwn
//         ? group.items.every(
//             (m) =>
//               m.itemDefault > 0 ||
//               m.itemMin <= 0 ||
//               getItemCount(group.sku, m.itemId) >= m.itemMin
//           )
//         : group.groupMin <= 0 || selected >= group.groupMin)

//     const isRequired =
//       !hasAllDefaults &&
//       (group.groupMin > 0 ||
//         (group.childHasOwn && group.items.some((m) => m.itemMin > 0 && m.itemDefault <= 0)))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {group.groupMax === 1 && !hasAllDefaults && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled ? '✓ Tanlandi' : 'Birini tanlang'}
//             </span>
//           )}
//           {hasAllDefaults && (
//             <span className={`${cls.modBadge} ${cls.modBadgeDone}`}>✓ Tanlandi</span>
//           )}
//           {isYasaCombo && group.groupMax > 1 && (
//             <span className={selected >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
//               {selected}/5 ta
//             </span>
//           )}
//           {!isYasaCombo && group.groupMax !== 1 && isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? '✓ Tanlandi'
//                 : group.childHasOwn
//                 ? 'Majburiy'
//                 : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!isYasaCombo && !group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>{selected}/{group.groupMax} ta</span>
//           )}
//         </Box>
//       </Box>
//     )
//   }
// )

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   const isSpecialCategory = useMemo(() => item?.modifier_groups?.length > 0, [item])

//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return title.includes('яса') || title.includes('yasa') || sku.includes('yasa')
//   }, [item])

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         const matched = flatFoods.find(
//           (f) =>
//             f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//             f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//             mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         const rawPrice = mod.price && parseFloat(mod.price) > 0 ? parseFloat(mod.price) : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,
//           itemMin, itemMax, itemFree, itemDefault, childHasOwn,
//         }
//       })

//       return { sku: group.sku || group.name, name: group.name, groupMin, groupMax, groupFree, childHasOwn, items }
//     })
//   }, [item, allProducts])

//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   const getGroupCount = useCallback(
//     (groupSku) => {
//       const g = selectedModifiers[groupSku] || {}
//       return Object.values(g).reduce((s, v) => s + v, 0)
//     },
//     [selectedModifiers]
//   )

//   const getItemCount = useCallback(
//     (groupSku, itemId) => (selectedModifiers[groupSku] || {})[itemId] || 0,
//     [selectedModifiers]
//   )

//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree
//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return
//         if (group.childHasOwn) {
//           total += Math.max(0, qty - mod.itemFree) * mod.price
//         } else {
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           total += (qty - freeForThis) * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   const isComboReady = useMemo(() => {
//     if (!isSpecialCategory) return true
//     return modifierGroups.every((group) => {
//       const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
//       if (hasAllDefaults) return true
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           if (mod.itemDefault > 0 || mod.itemMin <= 0) return true
//           return getItemCount(group.sku, mod.itemId) >= mod.itemMin
//         })
//       } else {
//         if (group.groupMin <= 0) return true
//         return getGroupCount(group.sku) >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isSpecialCategory])

//   const handleToggleItem = useCallback((groupSku, itemId) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       if (currentQty > 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       return { ...prev, [groupSku]: { [itemId]: 1 } }
//     })
//   }, [])

//   const handleChangeQty = useCallback(
//     (groupSku, itemId, delta, groupMax, itemMax) => {
//       setSelectedModifiers((prev) => {
//         const groupSel = { ...(prev[groupSku] || {}) }
//         const currentQty = groupSel[itemId] || 0
//         const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//         const newQty = currentQty + delta

//         if (newQty <= 0) {
//           const { [itemId]: _, ...rest } = groupSel
//           return { ...prev, [groupSku]: rest }
//         }
//         if (delta > 0 && groupMax > 1) {
//           if (isYasaCombo && totalInGroup >= 5) return prev
//           if (!isYasaCombo) {
//             if (itemMax > 0 && newQty > itemMax) return prev
//             if (totalInGroup >= groupMax) return prev
//           }
//         }
//         return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//       })
//     },
//     [isYasaCombo]
//   )

//   // ─── Cart item (modal orqali saqlangan narx bilan) ────────────────────────
//   const cartItem = cartItems?.find((d) => d.id === item?.id)

//   const handleAction = (e, action, product) => {
//     e.stopPropagation()
//     dispatch(action(product))
//   }

//   // ─── Birinchi marta savatga qo'shish ────────────────────────────────────────
//   // totalPrice (base + modif narxlari) dprice sifatida saqlanadi
//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     dispatch(addToCartAction({ ...item, dprice: String(Math.round(totalPrice)) }))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {/*
//                 ✅ TUZATILDI:
//                 - cartItem bor => saqlangan dprice ko'rsatiladi (modal orqali qo'shilgan narx)
//                 - cartItem yo'q => hisoblangan totalPrice (base + tanlangan modiflar)
//               */}
//               {cartItem ? formatPrice(cartItem.dprice) : formatPrice(totalPrice)}
//             </Typography>
//           </Box>

//           {isSpecialCategory ? (
//             cartItem ? (
//               <div className={cls.productCounter}>
//                 <IconButton
//                   onClick={(e) =>
//                     cartItem.quantity === 1
//                       ? handleAction(e, removeFromCartAction, item)
//                       : handleAction(e, reduceCartItemQuantityAction, item)
//                   }
//                 >
//                   <MinusIcon />
//                 </IconButton>
//                 <span>{cartItem.quantity}</span>
//                 {/*
//                   ✅ ASOSIY TUZATISH:
//                   item emas — cartItem ishlatiladi
//                   cartItem.dprice = modal orqali saqlangan totalPrice
//                   Har safar + bosganda shu narx bilan qo'shiladi, ikki marta qo'shilmaydi
//                 */}
//                 <IconButton onClick={(e) => handleAction(e, addToCartAction, cartItem)}>
//                   <PlusIcon />
//                 </IconButton>
//               </div>
//             ) : (
//               <button
//                 className={`${cls.productButton} ${!isComboReady ? cls.productButtonDisabled : ''}`}
//                 onClick={handleAddComboToCart}
//                 disabled={!isComboReady}
//               >
//                 {!isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart || 'Savatga'}
//               </button>
//             )  
//           ) : cartItem ? (
//             <div className={cls.productCounter}>
//               <IconButton
//                 onClick={(e) =>
//                   cartItem.quantity === 1
//                     ? handleAction(e, removeFromCartAction, item)
//                     : handleAction(e, reduceCartItemQuantityAction, item)
//                 }
//               >
//                 <MinusIcon />
//               </IconButton>
//               <span>{cartItem.quantity}</span>
//               {/* ✅ Oddiy mahsulot uchun ham cartItem */}
//               <IconButton onClick={(e) => handleAction(e, addToCartAction, cartItem)}>
//                 <PlusIcon />
//               </IconButton>
//             </div>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi ── */}
//         {isSpecialCategory && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 const hasAllDefaults = group.items.every((m) => m.itemDefault > 0)
//                 if (hasAllDefaults) return null
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemDefault <= 0 && m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b>{' '}
//                       {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   if (group.groupMin <= 0) return null
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader
//                   group={group}
//                   selectedModifiers={selectedModifiers}
//                   isYasaCombo={isYasaCombo}
//                   cls={cls}
//                   getItemCount={getItemCount}
//                   getGroupCount={getGroupCount}
//                 />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard
//                       key={mod.itemId}
//                       group={group}
//                       mod={mod}
//                       selectedModifiers={selectedModifiers}
//                       isYasaCombo={isYasaCombo}
//                       cls={cls}
//                       onToggle={handleToggleItem}
//                       onChangeQty={handleChangeQty}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? `${formatPrice(recom.dprice)}` : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton
//                           size="small"
//                           onClick={(e) =>
//                             inCart.quantity === 1
//                               ? handleAction(e, removeFromCartAction, recom)
//                               : handleAction(e, reduceCartItemQuantityAction, recom)
//                           }
//                         >
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         {/* ✅ inCart — saqlangan narx bilan */}
//                         <IconButton size="small" onClick={(e) => handleAction(e, addToCartAction, inCart)}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }

// import { Box, Typography, IconButton } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect, memo } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
//   removeFromCartAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import { MinusIcon, PlusIcon } from '../Icons'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// // ─── Narx formatlash ─────────────────────────────────────────────────────────
// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

// // ─── Savatga uchish animatsiyasi ──────────────────────────────────────────────
// function flyToCart(imgEl) {
//   const cartButton = document.getElementById('cartButton')
//   if (!cartButton || !imgEl) return
//   const imgRect = imgEl.getBoundingClientRect()
//   const cartRect = cartButton.getBoundingClientRect()
//   const clone = document.createElement('img')
//   clone.src = imgEl.src
//   clone.style.cssText = `
//     position:fixed;z-index:99999;pointer-events:none;
//     border-radius:50%;object-fit:contain;background:#fff;
//     box-shadow:0 4px 20px rgba(0,0,0,0.2);
//     width:${imgRect.width}px;height:${imgRect.height}px;
//     top:${imgRect.top}px;left:${imgRect.left}px;
//     opacity:1;transition:none;
//   `
//   document.body.appendChild(clone)
//   requestAnimationFrame(() =>
//     requestAnimationFrame(() => {
//       const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
//       const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
//       clone.style.transition =
//         'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
//       clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
//       clone.style.opacity = '0'
//     })
//   )
//   setTimeout(() => {
//     clone.remove()
//     cartButton.style.transition = 'transform 0.12s ease'
//     cartButton.style.transform = 'scale(1.2)'
//     setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
//   }, 720)
// }

// // ─── ModifierCard ─────────────────────────────────────────────────────────────
// const ModifierCard = memo(
//   ({ group, mod, selectedModifiers, isYasaCombo, cls, onToggle, onChangeQty }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const qty = groupSel[mod.itemId] || 0
//     const isSelected = qty > 0
//     const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

//     const isRadio = group.groupMax === 1
//     const isDefault = mod.itemDefault > 0

//     const canAdd = isRadio
//       ? true
//       : isYasaCombo
//         ? totalInGroup < 5
//         : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) {
//             onToggle(group.sku, mod.itemId)
//           } else if (canAdd) {
//             onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//           }
//         }}
//         style={{ cursor: isDefault ? 'default' : 'pointer' }}
//       >
//         <div className={cls.modCardImg}>
//           {mod.dlvimg ? (
//             <Image
//               loader={() => dynamicImageLink(mod.dlvimg)}
//               src={dynamicImageLink(mod.dlvimg)}
//               alt={mod.name}
//               width={64}
//               height={64}
//               unoptimized
//               style={{ objectFit: 'contain', width: '100%', height: '100%' }}
//             />
//           ) : (
//             <span style={{ fontSize: 28 }}>🍽️</span>
//           )}
//         </div>

//         <Box
//           className={cls.modCardInfo}
//           style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
//         >
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>
//             {mod.name}
//           </Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>min: {mod.itemMin} ta</Typography>
//           )}
//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)} </Typography>
//           )}
//         </Box>

//         {isDefault ? (
//           <div
//             style={{
//               width: 28, height: 28, borderRadius: '50%',
//               background: '#007855', flexShrink: 0,
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//             }}
//           >
//             <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
//               <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2"
//                 strokeLinecap="round" strokeLinejoin="round" />
//             </svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button
//                   className={cls.modCounterBtn}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
//                   }}
//                 >−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => {
//                     e.stopPropagation()
//                     if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                   }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => {
//                   e.stopPropagation()
//                   if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//                 }}
//               >+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   },
//   (prev, next) => {
//     const prevGroupSel = prev.selectedModifiers[prev.group.sku] || {}
//     const nextGroupSel = next.selectedModifiers[next.group.sku] || {}
//     const prevQty = prevGroupSel[prev.mod.itemId] || 0
//     const nextQty = nextGroupSel[next.mod.itemId] || 0
//     const prevTotal = Object.values(prevGroupSel).reduce((s, v) => s + v, 0)
//     const nextTotal = Object.values(nextGroupSel).reduce((s, v) => s + v, 0)
//     return prevQty === nextQty && prevTotal === nextTotal
//   }
// )

// // ─── GroupHeader ──────────────────────────────────────────────────────────────
// const GroupHeader = memo(
//   ({ group, selectedModifiers, isYasaCombo, cls, getItemCount, getGroupCount }) => {
//     const groupSel = selectedModifiers[group.sku] || {}
//     const selected = Object.values(groupSel).reduce((s, v) => s + v, 0)
//     const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)

//     const isFilled =
//       hasAllDefaults ||
//       (group.childHasOwn
//         ? group.items.every(
//           (m) =>
//             m.itemDefault > 0 ||
//             m.itemMin <= 0 ||
//             getItemCount(group.sku, m.itemId) >= m.itemMin
//         )
//         : group.groupMin <= 0 || selected >= group.groupMin)

//     const isRequired =
//       !hasAllDefaults &&
//       (group.groupMin > 0 ||
//         (group.childHasOwn && group.items.some((m) => m.itemMin > 0 && m.itemDefault <= 0)))

//     return (
//       <Box className={cls.modGroupHeader}>
//         <Typography className={cls.modHeading}>{group.name}</Typography>
//         <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//           {group.groupMax === 1 && !hasAllDefaults && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled ? '✓ Tanlandi' : 'Birini tanlang'}
//             </span>
//           )}
//           {hasAllDefaults && (
//             <span className={`${cls.modBadge} ${cls.modBadgeDone}`}>✓ Tanlandi</span>
//           )}
//           {isYasaCombo && group.groupMax > 1 && (
//             <span className={selected >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
//               {selected}/5 ta
//             </span>
//           )}
//           {!isYasaCombo && group.groupMax !== 1 && isRequired && (
//             <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//               {isFilled
//                 ? '✓ Tanlandi'
//                 : group.childHasOwn
//                   ? 'Majburiy'
//                   : `${selected}/${group.groupMin} tanlang`}
//             </span>
//           )}
//           {!isYasaCombo && !group.childHasOwn && group.groupMax > 1 && (
//             <span className={cls.modBadgeMax}>{selected}/{group.groupMax} ta</span>
//           )}
//         </Box>
//       </Box>
//     )
//   }
// )

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// // onClose — modal yopish callback
// export default function ProductModal({ item, cls, allProducts, onClose }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})

//   const isSpecialCategory = useMemo(() => item?.modifier_groups?.length > 0, [item])

//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''
//     const sku = item?.sku?.toLowerCase() || ''
//     return title.includes('яса') || title.includes('yasa') || sku.includes('yasa')
//   }, [item])

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

//     return item.modifier_groups.map((group) => {
//       const groupMin = group.restrictions?.minQuantity ?? 0
//       const groupMax = group.restrictions?.maxQuantity ?? 1
//       const groupFree = group.restrictions?.freeQuantity ?? 0
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

//       const items = (group.items || []).map((mod) => {
//         const itemMin = mod.restrictions?.minQuantity ?? 0
//         const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
//         const itemFree = mod.restrictions?.freeQuantity ?? 0
//         const itemDefault = mod.restrictions?.byDefault ?? 0

//         const matched = flatFoods.find(
//           (f) =>
//             f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//             f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//             mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         )

//         const rawPrice = mod.price && parseFloat(mod.price) > 0 ? parseFloat(mod.price) : 0

//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           description: mod.description || '',
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: rawPrice,
//           itemMin, itemMax, itemFree, itemDefault, childHasOwn,
//         }
//       })

//       return { sku: group.sku || group.name, name: group.name, groupMin, groupMax, groupFree, childHasOwn, items }
//     })
//   }, [item, allProducts])

//   const defaultSelections = useMemo(() => {
//     if (isYasaCombo) return {}
//     const result = {}
//     modifierGroups.forEach((group) => {
//       group.items.forEach((mod) => {
//         if (mod.itemDefault > 0) {
//           if (!result[group.sku]) result[group.sku] = {}
//           result[group.sku][mod.itemId] = mod.itemDefault
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, isYasaCombo])

//   useEffect(() => {
//     setSelectedModifiers(defaultSelections)
//   }, [item?.id])

//   const getGroupCount = useCallback(
//     (groupSku) => {
//       const g = selectedModifiers[groupSku] || {}
//       return Object.values(g).reduce((s, v) => s + v, 0)
//     },
//     [selectedModifiers]
//   )

//   const getItemCount = useCallback(
//     (groupSku, itemId) => (selectedModifiers[groupSku] || {})[itemId] || 0,
//     [selectedModifiers]
//   )

//   const extraPrice = useMemo(() => {
//     let total = 0
//     modifierGroups.forEach((group) => {
//       const groupSelections = selectedModifiers[group.sku] || {}
//       let groupFreeLeft = group.groupFree
//       group.items.forEach((mod) => {
//         const qty = groupSelections[mod.itemId] || 0
//         if (qty === 0 || mod.price === 0) return
//         if (group.childHasOwn) {
//           total += Math.max(0, qty - mod.itemFree) * mod.price
//         } else {
//           const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
//           groupFreeLeft -= freeForThis
//           total += (qty - freeForThis) * mod.price
//         }
//       })
//     })
//     return total
//   }, [selectedModifiers, modifierGroups])

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
//   const totalPrice = basePrice + extraPrice

//   const isComboReady = useMemo(() => {
//     if (!isSpecialCategory) return true
//     return modifierGroups.every((group) => {
//       const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
//       if (hasAllDefaults) return true
//       if (group.childHasOwn) {
//         return group.items.every((mod) => {
//           if (mod.itemDefault > 0 || mod.itemMin <= 0) return true
//           return getItemCount(group.sku, mod.itemId) >= mod.itemMin
//         })
//       } else {
//         if (group.groupMin <= 0) return true
//         return getGroupCount(group.sku) >= group.groupMin
//       }
//     })
//   }, [modifierGroups, getGroupCount, getItemCount, isSpecialCategory])

//   const handleToggleItem = useCallback((groupSku, itemId) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       if (currentQty > 0) {
//         const { [itemId]: _, ...rest } = groupSel
//         return { ...prev, [groupSku]: rest }
//       }
//       return { ...prev, [groupSku]: { [itemId]: 1 } }
//     })
//   }, [])

//   const handleChangeQty = useCallback(
//     (groupSku, itemId, delta, groupMax, itemMax) => {
//       setSelectedModifiers((prev) => {
//         const groupSel = { ...(prev[groupSku] || {}) }
//         const currentQty = groupSel[itemId] || 0
//         const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//         const newQty = currentQty + delta

//         if (newQty <= 0) {
//           const { [itemId]: _, ...rest } = groupSel
//           return { ...prev, [groupSku]: rest }
//         }
//         if (delta > 0 && groupMax > 1) {
//           if (isYasaCombo && totalInGroup >= 5) return prev
//           if (!isYasaCombo) {
//             if (itemMax > 0 && newQty > itemMax) return prev
//             if (totalInGroup >= groupMax) return prev
//           }
//         }
//         return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//       })
//     },
//     [isYasaCombo]
//   )

//   // ─── Tanlangan modifikatorlar ro'yxatini yasash ───────────────────────────
//   // Har bir modifier nomi + qty ni qaytaradi
//   const buildSelectedModifiersList = useCallback(() => {
//     const result = []
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0 && mod.itemDefault <= 0) {
//           result.push({ name: mod.name, qty, price: mod.price })
//         }
//       })
//     })
//     return result
//   }, [modifierGroups, selectedModifiers])

//   // ─── Savatga qo'shish — YANGI INSTANCE ────────────────────────────────────
//   // Har safar Savatga bosganda YANGI unikal id bilan alohida instance qo'shiladi
//   // selectedModifiers nomi ro'yxati ham saqlanadi (basket'da ko'rsatish uchun)
//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return

//     const selectedModList = buildSelectedModifiersList()

//     // Unikal instance id — har bir "Savatga" bosganda yangi
//     const instanceId = `${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

//     const cartEntry = {
//       ...item,
//       // instanceId orqali har bir set alohida karta bo'lib turadi
//       id: instanceId,
//       // Asl mahsulot id ni saqlaymiz (guruplash va matching uchun)
//       originalId: item.id,
//       dprice: String(Math.round(totalPrice)),
//       // Basket'da ko'rsatish uchun tanlangan modifikatorlar
//       selectedModsList: selectedModList,
//       // quantity 1 dan boshlanadi
//       quantity: 1,
//     }

//     dispatch(addToCartAction(cartEntry))
//     flyToCart(mainImgRef.current)

//     // ✅ Modalni yopish — har safar "Savatga" bosgandan keyin yopiladi
//     if (onClose) onClose()
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//     if (onClose) onClose()
//   }

//   const handleAddRecomToCart = (e, recom, imgEl) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(recom))
//     flyToCart(imgEl)
//   }

//   const recommendations = useMemo(() => {
//     if (!allProducts || isSpecialCategory) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id, isSpecialCategory])

//   if (!item) return null

//   return (
//     <Box className={cls.modalSplitLayout}>

//       {/* ── CHAP: Rasm ── */}
//       <Box className={cls.modalLeftSticky}>
//         <img
//           ref={mainImgRef}
//           src={dynamicImageLink(item?.dlvimg)}
//           alt={item?.title}
//           style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
//         />
//       </Box>

//       {/* ── O'NG: Scroll kontent ── */}
//       <Box className={cls.modalRightScroll}>

//         <Typography className={cls.modalTitle} variant="h4">
//           {item?.title}
//         </Typography>
//         <Typography
//           className={cls.modalDescription}
//           dangerouslySetInnerHTML={{ __html: item?.desc }}
//         />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>
//               {formatPrice(totalPrice)}
//             </Typography>
//           </Box>

//           {isSpecialCategory ? (
//             // Special category — har safar "Savatga" bosganda yangi instance
//             // Modal ichida counter YO'Q — faqat "Savatga" tugmasi
//             <button
//               className={`${cls.productButton} ${!isComboReady ? cls.productButtonDisabled : ''}`}
//               onClick={handleAddComboToCart}
//               disabled={!isComboReady}
//             >
//               {!isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart || 'Savatga'}
//             </button>
//           ) : (
//             <button className={cls.productButton} onClick={handleAddToCart}>
//               {btnText[locale]?.addToCart}
//             </button>
//           )}
//         </Box>

//         {/* ── Majburiy tanlash eslatmasi ── */}
//         {isSpecialCategory && !isComboReady && (
//           <Box className={cls.comboHint}>
//             <span>⚠️</span>
//             <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//               {modifierGroups.map((group) => {
//                 const hasAllDefaults = group.items.every((m) => m.itemDefault > 0)
//                 if (hasAllDefaults) return null
//                 if (group.childHasOwn) {
//                   const unmet = group.items.filter(
//                     (m) => m.itemDefault <= 0 && m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
//                   )
//                   if (!unmet.length) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b>{' '}
//                       {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
//                     </span>
//                   )
//                 } else {
//                   if (group.groupMin <= 0) return null
//                   const cnt = getGroupCount(group.sku)
//                   if (cnt >= group.groupMin) return null
//                   return (
//                     <span key={group.sku}>
//                       <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
//                     </span>
//                   )
//                 }
//               })}
//             </Box>
//           </Box>
//         )}

//         {/* ── MODIFIER GURUHLAR ── */}
//         {isSpecialCategory && modifierGroups.length > 0 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <GroupHeader
//                   group={group}
//                   selectedModifiers={selectedModifiers}
//                   isYasaCombo={isYasaCombo}
//                   cls={cls}
//                   getItemCount={getItemCount}
//                   getGroupCount={getGroupCount}
//                 />
//                 <Box className={cls.modGrid}>
//                   {group.items.map((mod) => (
//                     <ModifierCard
//                       key={mod.itemId}
//                       group={group}
//                       mod={mod}
//                       selectedModifiers={selectedModifiers}
//                       isYasaCombo={isYasaCombo}
//                       cls={cls}
//                       onToggle={handleToggleItem}
//                       onChangeQty={handleChangeQty}
//                     />
//                   ))}
//                 </Box>
//               </Box>
//             ))}
//           </Box>
//         )}

//         {/* ── TAVSIYALAR ── */}
//         {!isSpecialCategory && (
//           <Box className={cls.recomSection}>
//             <Typography variant="h6" className={cls.recomHeading}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <Box className={cls.recomGrid}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id)
//                 let recomImgEl = null
//                 return (
//                   <Box key={recom.id} className={cls.recomCard}>
//                     <Box className={cls.recomImgBox}>
//                       <img
//                         ref={(el) => { recomImgEl = el }}
//                         src={dynamicImageLink(recom?.dlvimg)}
//                         alt={recom.title}
//                         style={{ width: 100, height: 85, objectFit: 'contain' }}
//                       />
//                     </Box>
//                     <Typography className={cls.recomTitle}>{recom.title}</Typography>
//                     <Typography className={cls.recomCardPrice}>
//                       {recom?.dprice ? `${formatPrice(recom.dprice)}` : ''}
//                     </Typography>
//                     {inCart ? (
//                       <div className={cls.recomCounterOutline}>
//                         <IconButton
//                           size="small"
//                           onClick={(e) =>
//                             inCart.quantity === 1
//                               ? dispatch(removeFromCartAction(recom))
//                               : dispatch(reduceCartItemQuantityAction(recom))
//                           }
//                         >
//                           <MinusIcon />
//                         </IconButton>
//                         <span>{inCart.quantity}</span>
//                         <IconButton size="small" onClick={(e) => dispatch(addToCartAction(inCart))}>
//                           <PlusIcon />
//                         </IconButton>
//                       </div>
//                     ) : (
//                       <button
//                         className={cls.recomAddBtn}
//                         onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
//                       >
//                         + Qo'shish
//                       </button>
//                     )}
//                   </Box>
//                 )
//               })}
//             </Box>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }





import { Box, Typography, IconButton } from '@mui/material'
import Image from 'next/image'
import { useMemo, useRef, useState, useCallback, useEffect, memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { btnText } from '../../mock/menu'
import { useRouter } from 'next/router'
import {
  addToCartAction,
  reduceCartItemQuantityAction,
  removeFromCartAction,
} from '../../store/actions/cartActions/cartActions'
import { numberToPrice } from '../../utils/numberToPrice'
import { MinusIcon, PlusIcon } from '../Icons'
import dynamicImageLink from '../../utils/dynamicImageLink'

// ─── Narx formatlash ─────────────────────────────────────────────────────────
function formatPrice(price) {
  if (!price && price !== 0) return '0'
  const num = Math.round(parseFloat(price))
  if (isNaN(num)) return '0'
  return numberToPrice(String(num))
}

// ─── Savatga uchish animatsiyasi ──────────────────────────────────────────────
function flyToCart(imgEl) {
  const cartButton = document.getElementById('cartButton')
  if (!cartButton || !imgEl) return
  const imgRect = imgEl.getBoundingClientRect()
  const cartRect = cartButton.getBoundingClientRect()
  const clone = document.createElement('img')
  clone.src = imgEl.src
  clone.style.cssText = `
    position:fixed;z-index:99999;pointer-events:none;
    border-radius:50%;object-fit:contain;background:#fff;
    box-shadow:0 4px 20px rgba(0,0,0,0.2);
    width:${imgRect.width}px;height:${imgRect.height}px;
    top:${imgRect.top}px;left:${imgRect.left}px;
    opacity:1;transition:none;
  `
  document.body.appendChild(clone)
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      const toX = cartRect.left + cartRect.width / 2 - imgRect.left - imgRect.width / 2
      const toY = cartRect.top + cartRect.height / 2 - imgRect.top - imgRect.height / 2
      clone.style.transition =
        'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
      clone.style.transform = `translate(${toX}px,${toY}px) scale(0.12)`
      clone.style.opacity = '0'
    })
  )
  setTimeout(() => {
    clone.remove()
    cartButton.style.transition = 'transform 0.12s ease'
    cartButton.style.transform = 'scale(1.2)'
    setTimeout(() => { cartButton.style.transform = 'scale(1)' }, 130)
  }, 720)
}

// ─── ModifierCard ─────────────────────────────────────────────────────────────
const ModifierCard = memo(
  ({ group, mod, selectedModifiers, isYasaCombo, cls, onToggle, onChangeQty }) => {
    const groupSel = selectedModifiers[group.sku] || {}
    const qty = groupSel[mod.itemId] || 0
    const isSelected = qty > 0
    const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)

    const isRadio = group.groupMax === 1
    const isDefault = mod.itemDefault > 0

    const canAdd = isRadio
      ? true
      : isYasaCombo
      ? totalInGroup < 5
      : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

    return (
      <Box
        className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
        onClick={() => {
          if (isDefault) return
          if (isRadio) {
            onToggle(group.sku, mod.itemId)
          } else if (canAdd) {
            onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
          }
        }}
        style={{ cursor: isDefault ? 'default' : 'pointer' }}
      >
        <div className={cls.modCardImg}>
          {mod.dlvimg ? (
            <Image
              loader={() => dynamicImageLink(mod.dlvimg)}
              src={dynamicImageLink(mod.dlvimg)}
              alt={mod.name}
              width={64}
              height={64}
              unoptimized
              style={{ objectFit: 'contain', width: '100%', height: '100%' }}
            />
          ) : (
            <span style={{ fontSize: 28 }}>🍽️</span>
          )}
        </div>

        <Box
          className={cls.modCardInfo}
          style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}
        >
          <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>
            {mod.name}
          </Typography>
          {mod.itemMin > 0 && !isDefault && (
            <Typography className={cls.modCardMinHint}>min: {mod.itemMin} ta</Typography>
          )}
          {!isDefault && mod.price > 0 && (
            <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)} </Typography>
          )}
        </Box>

        {isDefault ? (
          <div
            style={{
              width: 28, height: 28, borderRadius: '50%',
              background: '#007855', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
              <path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ) : isRadio ? (
          <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
            {isSelected && <div className={cls.modRadioInner} />}
          </div>
        ) : (
          <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
            {isSelected ? (
              <>
                <button
                  className={cls.modCounterBtn}
                  onClick={(e) => {
                    e.stopPropagation()
                    onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax)
                  }}
                >−</button>
                <span className={cls.modCounterVal}>{qty}</span>
                <button
                  className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
                  }}
                >+</button>
              </>
            ) : (
              <button
                className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
                onClick={(e) => {
                  e.stopPropagation()
                  if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
                }}
              >+</button>
            )}
          </div>
        )}
      </Box>
    )
  },
  (prev, next) => {
    const prevGroupSel = prev.selectedModifiers[prev.group.sku] || {}
    const nextGroupSel = next.selectedModifiers[next.group.sku] || {}
    const prevQty = prevGroupSel[prev.mod.itemId] || 0
    const nextQty = nextGroupSel[next.mod.itemId] || 0
    const prevTotal = Object.values(prevGroupSel).reduce((s, v) => s + v, 0)
    const nextTotal = Object.values(nextGroupSel).reduce((s, v) => s + v, 0)
    return prevQty === nextQty && prevTotal === nextTotal
  }
)

// ─── GroupHeader ──────────────────────────────────────────────────────────────
const GroupHeader = memo(
  ({ group, selectedModifiers, isYasaCombo, cls, getItemCount, getGroupCount }) => {
    const groupSel = selectedModifiers[group.sku] || {}
    const selected = Object.values(groupSel).reduce((s, v) => s + v, 0)
    const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)

    const isFilled =
      hasAllDefaults ||
      (group.childHasOwn
        ? group.items.every(
            (m) =>
              m.itemDefault > 0 ||
              m.itemMin <= 0 ||
              getItemCount(group.sku, m.itemId) >= m.itemMin
          )
        : group.groupMin <= 0 || selected >= group.groupMin)

    const isRequired =
      !hasAllDefaults &&
      (group.groupMin > 0 ||
        (group.childHasOwn && group.items.some((m) => m.itemMin > 0 && m.itemDefault <= 0)))

    return (
      <Box className={cls.modGroupHeader}>
        <Typography className={cls.modHeading}>{group.name}</Typography>
        <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
          {group.groupMax === 1 && !hasAllDefaults && (
            <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
              {isFilled ? '✓ Tanlandi' : 'Birini tanlang'}
            </span>
          )}
          {hasAllDefaults && (
            <span className={`${cls.modBadge} ${cls.modBadgeDone}`}>✓ Tanlandi</span>
          )}
          {isYasaCombo && group.groupMax > 1 && (
            <span className={selected >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
              {selected}/5 ta
            </span>
          )}
          {!isYasaCombo && group.groupMax !== 1 && isRequired && (
            <span className={`${cls.modBadge} ${isFilled ? cls.modBadgeDone : cls.modBadgeRequired}`}>
              {isFilled
                ? '✓ Tanlandi'
                : group.childHasOwn
                ? 'Majburiy'
                : `${selected}/${group.groupMin} tanlang`}
            </span>
          )}
          {!isYasaCombo && !group.childHasOwn && group.groupMax > 1 && (
            <span className={cls.modBadgeMax}>{selected}/{group.groupMax} ta</span>
          )}
        </Box>
      </Box>
    )
  }
)

// ─── Asosiy komponent ─────────────────────────────────────────────────────────
// onClose — modal yopish callback
export default function ProductModal({ item, cls, allProducts, onClose }) {
  const dispatch = useDispatch()
  const { locale } = useRouter()
  const { cartItems } = useSelector((s) => s.cart)
  const mainImgRef = useRef(null)

  const [selectedModifiers, setSelectedModifiers] = useState({})

  const isSpecialCategory = useMemo(() => item?.modifier_groups?.length > 0, [item])

  const isYasaCombo = useMemo(() => {
    const title = item?.title?.toLowerCase() || ''
    const sku = item?.sku?.toLowerCase() || ''
    return title.includes('яса') || title.includes('yasa') || sku.includes('yasa')
  }, [item])

  const modifierGroups = useMemo(() => {
    if (!item?.modifier_groups?.length) return []
    const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []

    return item.modifier_groups.map((group) => {
      const groupMin = group.restrictions?.minQuantity ?? 0
      const groupMax = group.restrictions?.maxQuantity ?? 1
      const groupFree = group.restrictions?.freeQuantity ?? 0
      const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true

      const items = (group.items || []).map((mod) => {
        const itemMin = mod.restrictions?.minQuantity ?? 0
        const itemMax = mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99)
        const itemFree = mod.restrictions?.freeQuantity ?? 0
        const itemDefault = mod.restrictions?.byDefault ?? 0

        const matched = flatFoods.find(
          (f) =>
            f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
            f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
            mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
        )

        const rawPrice = mod.price && parseFloat(mod.price) > 0 ? parseFloat(mod.price) : 0

        return {
          itemId: mod.itemId || mod.sku,
          sku: mod.sku,
          name: mod.name,
          description: mod.description || '',
          dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
          price: rawPrice,
          itemMin, itemMax, itemFree, itemDefault, childHasOwn,
        }
      })

      return { sku: group.sku || group.name, name: group.name, groupMin, groupMax, groupFree, childHasOwn, items }
    })
  }, [item, allProducts])

  const defaultSelections = useMemo(() => {
    if (isYasaCombo) return {}
    const result = {}
    modifierGroups.forEach((group) => {
      group.items.forEach((mod) => {
        if (mod.itemDefault > 0) {
          if (!result[group.sku]) result[group.sku] = {}
          result[group.sku][mod.itemId] = mod.itemDefault
        }
      })
    })
    return result
  }, [modifierGroups, isYasaCombo])

  useEffect(() => {
    setSelectedModifiers(defaultSelections)
  }, [item?.id])

  const getGroupCount = useCallback(
    (groupSku) => {
      const g = selectedModifiers[groupSku] || {}
      return Object.values(g).reduce((s, v) => s + v, 0)
    },
    [selectedModifiers]
  )

  const getItemCount = useCallback(
    (groupSku, itemId) => (selectedModifiers[groupSku] || {})[itemId] || 0,
    [selectedModifiers]
  )

  const extraPrice = useMemo(() => {
    let total = 0
    modifierGroups.forEach((group) => {
      const groupSelections = selectedModifiers[group.sku] || {}
      let groupFreeLeft = group.groupFree
      group.items.forEach((mod) => {
        const qty = groupSelections[mod.itemId] || 0
        if (qty === 0 || mod.price === 0) return
        if (group.childHasOwn) {
          total += Math.max(0, qty - mod.itemFree) * mod.price
        } else {
          const freeForThis = Math.min(qty, Math.max(0, groupFreeLeft))
          groupFreeLeft -= freeForThis
          total += (qty - freeForThis) * mod.price
        }
      })
    })
    return total
  }, [selectedModifiers, modifierGroups])

  const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
  const totalPrice = basePrice + extraPrice

  const isComboReady = useMemo(() => {
    if (!isSpecialCategory) return true
    return modifierGroups.every((group) => {
      const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
      if (hasAllDefaults) return true
      if (group.childHasOwn) {
        return group.items.every((mod) => {
          if (mod.itemDefault > 0 || mod.itemMin <= 0) return true
          return getItemCount(group.sku, mod.itemId) >= mod.itemMin
        })
      } else {
        if (group.groupMin <= 0) return true
        return getGroupCount(group.sku) >= group.groupMin
      }
    })
  }, [modifierGroups, getGroupCount, getItemCount, isSpecialCategory])

  const handleToggleItem = useCallback((groupSku, itemId) => {
    setSelectedModifiers((prev) => {
      const groupSel = { ...(prev[groupSku] || {}) }
      const currentQty = groupSel[itemId] || 0
      if (currentQty > 0) {
        const { [itemId]: _, ...rest } = groupSel
        return { ...prev, [groupSku]: rest }
      }
      return { ...prev, [groupSku]: { [itemId]: 1 } }
    })
  }, [])

  const handleChangeQty = useCallback(
    (groupSku, itemId, delta, groupMax, itemMax) => {
      setSelectedModifiers((prev) => {
        const groupSel = { ...(prev[groupSku] || {}) }
        const currentQty = groupSel[itemId] || 0
        const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
        const newQty = currentQty + delta

        if (newQty <= 0) {
          const { [itemId]: _, ...rest } = groupSel
          return { ...prev, [groupSku]: rest }
        }
        if (delta > 0 && groupMax > 1) {
          if (isYasaCombo && totalInGroup >= 5) return prev
          if (!isYasaCombo) {
            if (itemMax > 0 && newQty > itemMax) return prev
            if (totalInGroup >= groupMax) return prev
          }
        }
        return { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
      })
    },
    [isYasaCombo]
  )

  // ─── Tanlangan modifikatorlar ro'yxatini yasash ───────────────────────────
  // Har bir modifier nomi + qty ni qaytaradi
  const buildSelectedModifiersList = useCallback(() => {
    const result = []
    modifierGroups.forEach((group) => {
      const groupSel = selectedModifiers[group.sku] || {}
      group.items.forEach((mod) => {
        const qty = groupSel[mod.itemId] || 0
        if (qty > 0) {
          result.push({ name: mod.name, qty, price: mod.price })
        }
      })
    })
    return result
  }, [modifierGroups, selectedModifiers])

  // ─── Savatga qo'shish — YANGI INSTANCE ────────────────────────────────────
  // Har safar Savatga bosganda YANGI unikal id bilan alohida instance qo'shiladi
  // selectedModifiers nomi ro'yxati ham saqlanadi (basket'da ko'rsatish uchun)
  const handleAddComboToCart = (e) => {
    e.stopPropagation()
    if (!isComboReady) return

    const selectedModList = buildSelectedModifiersList()

    // Unikal instance id — har bir "Savatga" bosganda yangi
    const instanceId = `${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

    const cartEntry = {
      ...item,
      // instanceId orqali har bir set alohida karta bo'lib turadi
      id: instanceId,
      // Asl mahsulot id ni saqlaymiz (guruplash va matching uchun)
      originalId: item.id,
      dprice: String(Math.round(totalPrice)),
      // Basket'da ko'rsatish uchun tanlangan modifikatorlar
      selectedModsList: selectedModList,
      // quantity 1 dan boshlanadi
      quantity: 1,
    }

    dispatch(addToCartAction(cartEntry))
    flyToCart(mainImgRef.current)

    // ✅ Modalni yopish — har safar "Savatga" bosgandan keyin yopiladi
    if (onClose) onClose()
  }

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch(addToCartAction(item))
    flyToCart(mainImgRef.current)
    if (onClose) onClose()
  }

  const handleAddRecomToCart = (e, recom, imgEl) => {
    e.stopPropagation()
    dispatch(addToCartAction(recom))
    flyToCart(imgEl)
  }

  const recommendations = useMemo(() => {
    if (!allProducts || isSpecialCategory) return []
    return allProducts
      ?.flatMap((cat) => cat.foods || [])
      ?.filter((f) => f.id !== item.id)
      ?.sort(() => 0.5 - Math.random())
      ?.slice(0, 4)
  }, [allProducts, item.id, isSpecialCategory])

  if (!item) return null

  return (
    <Box className={cls.modalSplitLayout}>

      {/* ── CHAP: Rasm ── */}
      <Box className={cls.modalLeftSticky}>
        <img
          ref={mainImgRef}
          src={dynamicImageLink(item?.dlvimg)}
          alt={item?.title}
          style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }}
        />
      </Box>

      {/* ── O'NG: Scroll kontent ── */}
      <Box className={cls.modalRightScroll}>

        <Typography className={cls.modalTitle} variant="h4">
          {item?.title}
        </Typography>
        <Typography
          className={cls.modalDescription}
          dangerouslySetInnerHTML={{ __html: item?.desc }}
        />

        {/* ── Narx + Tugma ── */}
        <Box className={cls.modalFooter}>
          <Box>
            <Typography className={cls.modalPriceGreen}>
              {formatPrice(totalPrice)}
            </Typography>
          </Box>

          {isSpecialCategory ? (
            // Special category — har safar "Savatga" bosganda yangi instance
            // Modal ichida counter YO'Q — faqat "Savatga" tugmasi
            <button
              className={`${cls.productButton} ${!isComboReady ? cls.productButtonDisabled : ''}`}
              onClick={handleAddComboToCart}
              disabled={!isComboReady}
            >
              {!isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart || 'Savatga'}
            </button>
          ) : (
            <button className={cls.productButton} onClick={handleAddToCart}>
              {btnText[locale]?.addToCart}
            </button>
          )}
        </Box>

        {/* ── Majburiy tanlash eslatmasi ── */}
        {isSpecialCategory && !isComboReady && (
          <Box className={cls.comboHint}>
            <span>⚠️</span>
            <Box style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {modifierGroups.map((group) => {
                const hasAllDefaults = group.items.every((m) => m.itemDefault > 0)
                if (hasAllDefaults) return null
                if (group.childHasOwn) {
                  const unmet = group.items.filter(
                    (m) => m.itemDefault <= 0 && m.itemMin > 0 && getItemCount(group.sku, m.itemId) < m.itemMin
                  )
                  if (!unmet.length) return null
                  return (
                    <span key={group.sku}>
                      <b>{group.name}:</b>{' '}
                      {unmet.map((m) => `"${m.name}" — ${m.itemMin} ta`).join(', ')}
                    </span>
                  )
                } else {
                  if (group.groupMin <= 0) return null
                  const cnt = getGroupCount(group.sku)
                  if (cnt >= group.groupMin) return null
                  return (
                    <span key={group.sku}>
                      <b>{group.name}:</b> {cnt}/{group.groupMin} tanlang
                    </span>
                  )
                }
              })}
            </Box>
          </Box>
        )}

        {/* ── MODIFIER GURUHLAR ── */}
        {isSpecialCategory && modifierGroups.length > 0 && (
          <Box className={cls.modifiersContainer}>
            {modifierGroups.map((group) => (
              <Box key={group.sku} className={cls.modSection}>
                <GroupHeader
                  group={group}
                  selectedModifiers={selectedModifiers}
                  isYasaCombo={isYasaCombo}
                  cls={cls}
                  getItemCount={getItemCount}
                  getGroupCount={getGroupCount}
                />
                <Box className={cls.modGrid}>
                  {group.items.map((mod) => (
                    <ModifierCard
                      key={mod.itemId}
                      group={group}
                      mod={mod}
                      selectedModifiers={selectedModifiers}
                      isYasaCombo={isYasaCombo}
                      cls={cls}
                      onToggle={handleToggleItem}
                      onChangeQty={handleChangeQty}
                    />
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        )}

        {/* ── TAVSIYALAR ── */}
        {!isSpecialCategory && (
          <Box className={cls.recomSection}>
            <Typography variant="h6" className={cls.recomHeading}>
              Sizga tavsiya etamiz
            </Typography>
            <Box className={cls.recomGrid}>
              {recommendations.map((recom) => {
                const inCart = cartItems?.find((c) => c.id === recom.id)
                let recomImgEl = null
                return (
                  <Box key={recom.id} className={cls.recomCard}>
                    <Box className={cls.recomImgBox}>
                      <img
                        ref={(el) => { recomImgEl = el }}
                        src={dynamicImageLink(recom?.dlvimg)}
                        alt={recom.title}
                        style={{ width: 100, height: 85, objectFit: 'contain' }}
                      />
                    </Box>
                    <Typography className={cls.recomTitle}>{recom.title}</Typography>
                    <Typography className={cls.recomCardPrice}>
                      {recom?.dprice ? `${formatPrice(recom.dprice)}` : ''}
                    </Typography>
                    {inCart ? (
                      <div className={cls.recomCounterOutline}>
                        <IconButton
                          size="small"
                          onClick={(e) =>
                            inCart.quantity === 1
                              ? dispatch(removeFromCartAction(recom))
                              : dispatch(reduceCartItemQuantityAction(recom))
                          }
                        >
                          <MinusIcon />
                        </IconButton>
                        <span>{inCart.quantity}</span>
                        <IconButton size="small" onClick={(e) => dispatch(addToCartAction(inCart))}>
                          <PlusIcon />
                        </IconButton>
                      </div>
                    ) : (
                      <button
                        className={cls.recomAddBtn}
                        onClick={(e) => handleAddRecomToCart(e, recom, recomImgEl)}
                      >
                        + Qo'shish
                      </button>
                    )}
                  </Box>
                )
              })}
            </Box>
          </Box>
        )}

      </Box>
    </Box>
  )
}




// YENDI UI_@2




























// import { useState, useCallback, useMemo, useRef, useEffect } from "react";

// // ── Rasmlar FAQAT API dan keladi — hech qanday hardcoded URL yo'q ─────────────
// // item.dlvimg        → mahsulot rasmi (API dan)
// // mod.buttonImageUrl → modifier rasmi (API dan)
// // Agar rasm yo'q bo'lsa → emoji placeholder ko'rsatiladi

// function formatPrice(price) {
//   if (!price && price !== 0) return "0";
//   const num = Math.round(parseFloat(price));
//   if (isNaN(num)) return "0";
//   return num.toLocaleString("uz-UZ");
// }

// // API dan kelgan rasm linkini dinamik qilish
// function dynamicImg(src) {
//   if (!src) return null;
//   if (src.startsWith("http") || src.startsWith("/")) return src;
//   return `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL || ""}${src}`;
// }

// // ─────────────────────────── MODAL ───────────────────────────────────────────
// export function ProductModal({ item, allProducts = [], onClose }) {
//   const [selectedModifiers, setSelectedModifiers] = useState({});
//   const [cartQty, setCartQty] = useState(0);
//   const [addedAnim, setAddedAnim] = useState(false);
//   const scrollRef = useRef(null);

//   const isSpecialCategory = item?.modifier_groups?.length > 0;

//   const isYasaCombo = useMemo(() => {
//     const t = item?.title?.toLowerCase() || "";
//     return t.includes("яса") || t.includes("yasa");
//   }, [item]);

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return [];
//     const flatFoods = allProducts.flatMap((cat) => cat.foods || []);
//     return item.modifier_groups.map((group) => {
//       const groupMin = group.restrictions?.minQuantity ?? 0;
//       const groupMax = group.restrictions?.maxQuantity ?? 1;
//       const groupFree = group.restrictions?.freeQuantity ?? 0;
//       const childHasOwn = group.childModifiersHaveMinMaxRestrictions === true;
//       const items = (group.items || []).map((mod) => {
//         const matched = flatFoods.find(
//           (f) =>
//             f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim() ||
//             f.title?.toLowerCase().includes(mod.name?.toLowerCase().trim()) ||
//             mod.name?.toLowerCase().includes(f.title?.toLowerCase().trim())
//         );
//         return {
//           itemId: mod.itemId || mod.sku,
//           name: mod.name,
//           // Rasm API dan: buttonImageUrl → matched food rasm → null
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || null,
//           price: mod.price && parseFloat(mod.price) > 0 ? parseFloat(mod.price) : 0,
//           itemDefault: mod.restrictions?.byDefault ?? 0,
//           itemMin: mod.restrictions?.minQuantity ?? 0,
//           itemMax: mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99),
//           itemFree: mod.restrictions?.freeQuantity ?? 0,
//           childHasOwn,
//         };
//       });
//       return { sku: group.sku || group.name, name: group.name, groupMin, groupMax, groupFree, childHasOwn, items };
//     });
//   }, [item, allProducts]);

//   const recommendations = useMemo(() => {
//     if (isSpecialCategory) return [];
//     return allProducts
//       .flatMap((cat) => cat.foods || [])
//       .filter((f) => f.id !== item?.id)
//       .sort(() => 0.5 - Math.random())
//       .slice(0, 4);
//   }, [allProducts, item?.id, isSpecialCategory]);

//   useEffect(() => {
//     setSelectedModifiers({});
//     setCartQty(0);
//   }, [item?.id]);

//   const getGroupCount = useCallback(
//     (sku) => Object.values(selectedModifiers[sku] || {}).reduce((s, v) => s + v, 0),
//     [selectedModifiers]
//   );
//   const getItemCount = useCallback(
//     (sku, id) => (selectedModifiers[sku] || {})[id] || 0,
//     [selectedModifiers]
//   );

//   const extraPrice = useMemo(() => {
//     let total = 0;
//     modifierGroups.forEach((group) => {
//       const gs = selectedModifiers[group.sku] || {};
//       let freeLeft = group.groupFree;
//       group.items.forEach((mod) => {
//         const qty = gs[mod.itemId] || 0;
//         if (!qty || !mod.price) return;
//         if (group.childHasOwn) {
//           total += Math.max(0, qty - mod.itemFree) * mod.price;
//         } else {
//           const free = Math.min(qty, Math.max(0, freeLeft));
//           freeLeft -= free;
//           total += (qty - free) * mod.price;
//         }
//       });
//     });
//     return total;
//   }, [selectedModifiers, modifierGroups]);

//   const basePrice = item?.dprice ? parseFloat(item.dprice) : 0;
//   const totalPrice = basePrice + extraPrice;

//   const isComboReady = useMemo(() => {
//     if (!isYasaCombo) return true;
//     return modifierGroups.every((g) => getGroupCount(g.sku) >= g.groupMin);
//   }, [modifierGroups, getGroupCount, isYasaCombo]);

//   const handleToggleRadio = useCallback((sku, id) => {
//     setSelectedModifiers((prev) => ({ ...prev, [sku]: { [id]: 1 } }));
//   }, []);

//   const handleChangeQty = useCallback((sku, id, delta, groupMax) => {
//     setSelectedModifiers((prev) => {
//       const gs = { ...(prev[sku] || {}) };
//       const cur = gs[id] || 0;
//       const total = Object.values(gs).reduce((s, v) => s + v, 0);
//       const next = cur + delta;
//       if (next <= 0) { const { [id]: _, ...rest } = gs; return { ...prev, [sku]: rest }; }
//       if (delta > 0 && total >= groupMax) return prev;
//       return { ...prev, [sku]: { ...gs, [id]: next } };
//     });
//   }, []);

//   const unmetGroups = modifierGroups.filter((g) => getGroupCount(g.sku) < g.groupMin);

//   if (!item) return null;

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
//         .pm-ov{
//           position:fixed;inset:0;z-index:9999;
//           background:rgba(0,22,11,.62);backdrop-filter:blur(12px);
//           display:flex;align-items:center;justify-content:center;padding:16px;
//           animation:ovIn .25s ease;
//         }
//         @keyframes ovIn{from{opacity:0}to{opacity:1}}
//         .pm-box{
//           font-family:'Plus Jakarta Sans',sans-serif;
//           background:#f8faf8;border-radius:24px;
//           width:100%;max-width:860px;max-height:92vh;
//           display:flex;overflow:hidden;
//           box-shadow:0 40px 100px rgba(0,60,30,.24),0 0 0 1px rgba(0,120,60,.1);
//           animation:mdIn .4s cubic-bezier(.34,1.56,.64,1);
//         }
//         @keyframes mdIn{from{opacity:0;transform:scale(.88) translateY(28px)}to{opacity:1;transform:scale(1) translateY(0)}}

//         /* LEFT */
//         .pm-left{
//           width:310px;min-width:310px;
//           background:linear-gradient(155deg,#003d20 0%,#005c2e 55%,#007840 100%);
//           display:flex;flex-direction:column;align-items:center;justify-content:center;
//           padding:36px 22px;position:relative;overflow:hidden;
//         }
//         .pm-left::before{
//           content:'';position:absolute;inset:0;
//           background:radial-gradient(ellipse 150% 60% at 50% 110%,rgba(0,220,100,.18),transparent 60%);
//           pointer-events:none;
//         }
//         .pm-left::after{
//           content:'';position:absolute;top:-70px;right:-70px;
//           width:220px;height:220px;border-radius:50%;
//           border:1px solid rgba(255,255,255,.07);pointer-events:none;
//         }
//         .pm-left-badge{
//           position:absolute;top:16px;left:16px;z-index:2;
//           background:rgba(255,255,255,.13);backdrop-filter:blur(6px);
//           border:1px solid rgba(255,255,255,.2);
//           color:#fff;font-size:10px;font-weight:700;
//           padding:5px 12px;border-radius:20px;
//           text-transform:uppercase;letter-spacing:.8px;
//         }
//         .pm-img{
//           position:relative;z-index:1;
//           width:210px;height:210px;
//           filter:drop-shadow(0 22px 38px rgba(0,0,0,.48));
//           animation:flt 4s ease-in-out infinite;
//         }
//         @keyframes flt{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}
//         .pm-img img{width:100%;height:100%;object-fit:contain;}
//         .pm-img-ph{
//           width:100%;height:100%;border-radius:20px;
//           background:rgba(255,255,255,.08);
//           display:flex;align-items:center;justify-content:center;
//           font-size:60px;
//         }
//         .pm-linfo{position:relative;z-index:1;margin-top:20px;text-align:center;}
//         .pm-llbl{color:rgba(255,255,255,.4);font-size:10px;text-transform:uppercase;letter-spacing:1.5px;margin-bottom:5px;}
//         .pm-lprice{color:#fff;font-size:32px;font-weight:800;line-height:1;}
//         .pm-lcur{font-size:15px;font-weight:500;opacity:.65;margin-left:3px;}
//         .pm-lextra{
//           display:inline-block;margin-top:6px;
//           font-size:11px;color:rgba(255,255,255,.45);
//           background:rgba(255,255,255,.08);border-radius:8px;padding:3px 10px;
//         }

//         /* RIGHT */
//         .pm-right{flex:1;display:flex;flex-direction:column;overflow:hidden;}
//         .pm-hdr{padding:22px 26px 0;position:relative;}
//         .pm-cls{
//           position:absolute;top:16px;right:16px;
//           width:34px;height:34px;border-radius:50%;
//           background:#edf2ee;border:none;cursor:pointer;
//           display:flex;align-items:center;justify-content:center;
//           color:#4a7a5a;font-size:15px;transition:all .18s;
//         }
//         .pm-cls:hover{background:#007840;color:#fff;transform:scale(1.08);}
//         .pm-title{font-size:21px;font-weight:800;color:#0a2416;line-height:1.25;padding-right:44px;}
//         .pm-desc{margin-top:6px;color:#6b8a77;font-size:13px;line-height:1.6;}

//         /* Tabs */
//         .pm-tabs{display:flex;gap:7px;padding:14px 26px 0;overflow-x:auto;scrollbar-width:none;}
//         .pm-tabs::-webkit-scrollbar{display:none;}
//         .pm-tab{
//           padding:6px 14px;border-radius:20px;border:1.5px solid #d4e8dc;background:#fff;
//           font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:600;
//           color:#4a7a5a;cursor:pointer;white-space:nowrap;transition:all .18s;
//           display:flex;align-items:center;gap:5px;
//         }
//         .pm-tab:hover{border-color:#007840;color:#007840;}
//         .pm-tab.done{border-color:#007840;color:#007840;background:#f0faf4;}
//         .pm-tdot{width:6px;height:6px;border-radius:50%;background:#f87171;flex-shrink:0;transition:background .2s;}
//         .pm-tab.done .pm-tdot{background:#22c55e;}

//         /* Scroll */
//         .pm-scroll{flex:1;overflow-y:auto;padding:14px 26px;scrollbar-width:thin;scrollbar-color:#c8ddd0 transparent;}
//         .pm-scroll::-webkit-scrollbar{width:3px;}
//         .pm-scroll::-webkit-scrollbar-thumb{background:#c0d9c9;border-radius:4px;}

//         /* Group */
//         .pm-ghead{display:flex;align-items:center;gap:9px;margin-bottom:3px;}
//         .pm-gtitle{font-size:14px;font-weight:700;color:#0a2416;}
//         .pm-gsub{font-size:11.5px;color:#8aaa97;margin-bottom:12px;}
//         .pm-breq{display:inline-flex;align-items:center;padding:3px 9px;border-radius:10px;font-size:11px;font-weight:600;background:#fff4f0;color:#e85c2b;border:1px solid #ffd0bc;}
//         .pm-bdone{background:#f0faf4;color:#16a34a;border-color:#bbf7d0;}

//         /* Mod grid */
//         .pm-mgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:22px;}
//         .pm-mcard{
//           border:1.5px solid #e4ede8;border-radius:14px;background:#fff;
//           padding:11px;cursor:pointer;transition:all .18s;
//           display:flex;align-items:center;gap:10px;overflow:hidden;
//         }
//         .pm-mcard:hover{border-color:#a8d4bb;box-shadow:0 4px 14px rgba(0,100,50,.08);transform:translateY(-1px);}
//         .pm-mcard.sel{border-color:#007840;background:linear-gradient(135deg,#f0faf5,#fff);box-shadow:0 4px 16px rgba(0,120,64,.14);}
//         .pm-mimg{
//           width:50px;height:50px;border-radius:10px;
//           background:#f0f5f2;flex-shrink:0;
//           display:flex;align-items:center;justify-content:center;overflow:hidden;
//         }
//         .pm-mimg img{width:100%;height:100%;object-fit:cover;}
//         .pm-mname{font-size:12px;font-weight:600;color:#0a2416;line-height:1.3;margin-bottom:2px;}
//         .pm-mprice{font-size:11.5px;font-weight:700;color:#007840;}
//         .pm-mchk{
//           width:20px;height:20px;border-radius:50%;
//           border:2px solid #d4e8dc;flex-shrink:0;
//           display:flex;align-items:center;justify-content:center;transition:all .18s;
//           min-width:20px;
//         }
//         .pm-mcard.sel .pm-mchk{background:#007840;border-color:#007840;}

//         /* Recs */
//         .pm-rtitle{font-size:15px;font-weight:800;color:#0a2416;margin-bottom:13px;}
//         .pm-rgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;}
//         .pm-rcard{border:1.5px solid #e4ede8;border-radius:14px;background:#fff;padding:13px;display:flex;flex-direction:column;align-items:center;gap:7px;transition:all .18s;}
//         .pm-rcard:hover{border-color:#a8d4bb;box-shadow:0 4px 14px rgba(0,100,50,.08);}
//         .pm-rimg{width:80px;height:70px;display:flex;align-items:center;justify-content:center;overflow:hidden;}
//         .pm-rimg img{width:100%;height:100%;object-fit:contain;}
//         .pm-rname{font-size:12.5px;font-weight:600;color:#0a2416;text-align:center;line-height:1.3;}
//         .pm-rprice{font-size:13px;font-weight:700;color:#007840;}
//         .pm-rbtn{width:100%;padding:7px;border-radius:10px;border:1.5px solid #007840;background:transparent;font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:600;color:#007840;cursor:pointer;transition:all .18s;}
//         .pm-rbtn:hover{background:#007840;color:#fff;}

//         /* Footer */
//         .pm-foot{padding:13px 26px 18px;border-top:1px solid #e4ede8;background:#fff;display:flex;align-items:center;gap:14px;}
//         .pm-plbl{font-size:10px;color:#8aaa97;text-transform:uppercase;letter-spacing:1.2px;margin-bottom:1px;}
//         .pm-pval{font-size:25px;font-weight:800;color:#0a2416;line-height:1;}
//         .pm-pcur{font-size:13px;font-weight:500;color:#8aaa97;margin-left:2px;}
//         .pm-abtn{
//           padding:13px 26px;border-radius:14px;
//           background:linear-gradient(135deg,#008846,#005c2e);
//           color:#fff;border:none;cursor:pointer;
//           font-family:'Plus Jakarta Sans',sans-serif;
//           font-size:14px;font-weight:700;
//           box-shadow:0 8px 24px rgba(0,100,50,.28);
//           transition:all .2s;white-space:nowrap;
//           display:flex;align-items:center;gap:8px;
//         }
//         .pm-abtn:hover{transform:translateY(-2px);box-shadow:0 12px 28px rgba(0,100,50,.38);}
//         .pm-abtn:active{transform:translateY(0);}
//         .pm-abtn.dis{background:linear-gradient(135deg,#b5c9bb,#9eb4a6);box-shadow:none;cursor:not-allowed;}
//         .pm-abtn.pop{animation:pop .35s cubic-bezier(.34,1.56,.64,1);}
//         @keyframes pop{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
//         .pm-cnt{display:flex;align-items:center;gap:12px;background:#f0f7f3;border-radius:14px;padding:7px 14px;}
//         .pm-cbtn{width:32px;height:32px;border-radius:50%;background:#fff;border:1.5px solid #d4e8dc;display:flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;color:#007840;transition:all .15s;}
//         .pm-cbtn:hover{background:#007840;color:#fff;border-color:#007840;}
//         .pm-cval{font-size:19px;font-weight:800;color:#0a2416;min-width:22px;text-align:center;}

//         /* Hint */
//         .pm-hint{margin:0 26px 10px;background:#f0faf5;border:1px solid #bbf7d0;border-radius:12px;padding:10px 14px;}
//         .pm-hint-t{font-size:11.5px;font-weight:700;color:#16a34a;margin-bottom:4px;}
//         .pm-hint-i{font-size:11.5px;color:#4a7a5a;padding-left:12px;}

//         @media(max-width:680px){
//           .pm-box{flex-direction:column;border-radius:20px 20px 0 0;max-height:96vh;margin-top:auto;}
//           .pm-left{width:100%;min-width:unset;flex-direction:row;justify-content:space-between;padding:18px 22px;}
//           .pm-img{width:95px;height:95px;}
//           .pm-linfo{margin-top:0;text-align:left;}
//           .pm-lprice{font-size:20px;}
//         }
//       `}</style>

//       <div className="pm-ov" onClick={onClose}>
//         <div className="pm-box" onClick={(e) => e.stopPropagation()}>

//           {/* LEFT */}
//           <div className="pm-left">
//             {item.badge && <div className="pm-left-badge">{item.badge}</div>}
//             <div className="pm-img">
//               {dynamicImg(item.dlvimg)
//                 ? <img src={dynamicImg(item.dlvimg)} alt={item.title} />
//                 : <div className="pm-img-ph">🍽️</div>
//               }
//             </div>
//             <div className="pm-linfo">
//               <div className="pm-llbl">Narx</div>
//               <div className="pm-lprice">
//                 {formatPrice(totalPrice)}<span className="pm-lcur">so'm</span>
//               </div>
//               {extraPrice > 0 && (
//                 <div className="pm-lextra">+{formatPrice(extraPrice)} so'm qo'shimcha</div>
//               )}
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="pm-right">
//             <div className="pm-hdr">
//               <button className="pm-cls" onClick={onClose}>✕</button>
//               <div className="pm-title">{item.title}</div>
//               <div className="pm-desc" dangerouslySetInnerHTML={{ __html: item.desc }} />
//             </div>

//             {/* Tabs */}
//             {isSpecialCategory && modifierGroups.length > 0 && (
//               <div className="pm-tabs">
//                 {modifierGroups.map((group) => {
//                   const done = getGroupCount(group.sku) >= group.groupMin;
//                   return (
//                     <button
//                       key={group.sku}
//                       className={`pm-tab ${done ? "done" : ""}`}
//                       onClick={() =>
//                         document.getElementById(`grp-${group.sku}`)
//                           ?.scrollIntoView({ behavior: "smooth", block: "start" })
//                       }
//                     >
//                       <div className="pm-tdot" />
//                       {group.name}
//                     </button>
//                   );
//                 })}
//               </div>
//             )}

//             <div className="pm-scroll" ref={scrollRef}>
//               {/* Modifier groups */}
//               {isSpecialCategory && modifierGroups.map((group) => (
//                 <div key={group.sku} id={`grp-${group.sku}`}>
//                   <div className="pm-ghead">
//                     <div className="pm-gtitle">{group.name}</div>
//                     {group.groupMin > 0 && (
//                       <span className={`pm-breq ${getGroupCount(group.sku) >= group.groupMin ? "pm-bdone" : ""}`}>
//                         {getGroupCount(group.sku) >= group.groupMin
//                           ? "✓ Tanlandi"
//                           : `${getGroupCount(group.sku)}/${group.groupMin} tanlang`}
//                       </span>
//                     )}
//                   </div>
//                   <div className="pm-gsub">
//                     {group.groupMax === 1
//                       ? "Faqat bittasini tanlang"
//                       : `${getGroupCount(group.sku)}/${group.groupMax} ta`}
//                   </div>
//                   <div className="pm-mgrid">
//                     {group.items.map((mod) => {
//                       const sel = getItemCount(group.sku, mod.itemId) > 0;
//                       return (
//                         <div
//                           key={mod.itemId}
//                           className={`pm-mcard ${sel ? "sel" : ""}`}
//                           onClick={() =>
//                             group.groupMax === 1
//                               ? handleToggleRadio(group.sku, mod.itemId)
//                               : handleChangeQty(group.sku, mod.itemId, sel ? -1 : 1, group.groupMax)
//                           }
//                         >
//                           <div className="pm-mimg">
//                             {dynamicImg(mod.dlvimg)
//                               ? <img src={dynamicImg(mod.dlvimg)} alt={mod.name} />
//                               : <span style={{ fontSize: 22 }}>🍽️</span>
//                             }
//                           </div>
//                           <div style={{ flex: 1, minWidth: 0 }}>
//                             <div className="pm-mname">{mod.name}</div>
//                             {mod.price > 0 && (
//                               <div className="pm-mprice">+{formatPrice(mod.price)} so'm</div>
//                             )}
//                           </div>
//                           <div className="pm-mchk">
//                             {sel && (
//                               <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
//                                 <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
//                               </svg>
//                             )}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               ))}

//               {/* Recommendations */}
//               {!isSpecialCategory && recommendations.length > 0 && (
//                 <>
//                   <div className="pm-rtitle">Sizga tavsiya etamiz</div>
//                   <div className="pm-rgrid">
//                     {recommendations.map((rec) => (
//                       <div key={rec.id} className="pm-rcard">
//                         <div className="pm-rimg">
//                           {dynamicImg(rec.dlvimg)
//                             ? <img src={dynamicImg(rec.dlvimg)} alt={rec.title} />
//                             : <span style={{ fontSize: 32 }}>🍽️</span>
//                           }
//                         </div>
//                         <div className="pm-rname">{rec.title}</div>
//                         <div className="pm-rprice">{formatPrice(rec.dprice)} so'm</div>
//                         <button className="pm-rbtn">+ Qo'shish</button>
//                       </div>
//                     ))}
//                   </div>
//                 </>
//               )}
//             </div>

//             {/* Combo hint */}
//             {isSpecialCategory && !isComboReady && unmetGroups.length > 0 && (
//               <div className="pm-hint">
//                 <div className="pm-hint-t">⚠ Tanlashni yakunlang</div>
//                 {unmetGroups.map((g) => (
//                   <div key={g.sku} className="pm-hint-i">
//                     • {g.name}: {getGroupCount(g.sku)}/{g.groupMin} tanlang
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Footer */}
//             <div className="pm-foot">
//               <div style={{ flex: 1 }}>
//                 <div className="pm-plbl">Jami narx</div>
//                 <div className="pm-pval">
//                   {formatPrice(totalPrice)}<span className="pm-pcur"> so'm</span>
//                 </div>
//               </div>
//               {cartQty > 0 ? (
//                 <div className="pm-cnt">
//                   <button className="pm-cbtn" onClick={() => setCartQty((q) => Math.max(0, q - 1))}>−</button>
//                   <span className="pm-cval">{cartQty}</span>
//                   <button className="pm-cbtn" onClick={() => setCartQty((q) => q + 1)}>+</button>
//                 </div>
//               ) : (
//                 <button
//                   className={`pm-abtn ${isYasaCombo && !isComboReady ? "dis" : ""} ${addedAnim ? "pop" : ""}`}
//                   onClick={() => {
//                     if (isYasaCombo && !isComboReady) return;
//                     setCartQty(1);
//                     setAddedAnim(true);
//                     setTimeout(() => setAddedAnim(false), 400);
//                   }}
//                 >
//                   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
//                     <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
//                     <line x1="3" y1="6" x2="21" y2="6" />
//                     <path d="M16 10a4 4 0 01-8 0" />
//                   </svg>
//                   {isYasaCombo && !isComboReady ? "Tanlang..." : "Savatga qo'shish"}
//                 </button>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// // ─────────────────────────── PRODUCT CARD ────────────────────────────────────
// export function ProductCard({ item, onOpen }) {
//   const imgSrc = dynamicImg(item?.dlvimg);
//   return (
//     <div
//       style={{
//         background: "#fff", borderRadius: 18, border: "1.5px solid #e4ede8",
//         overflow: "hidden", cursor: "pointer", transition: "all .22s",
//         display: "flex", flexDirection: "column",
//         fontFamily: "'Plus Jakarta Sans', sans-serif",
//       }}
//       onClick={() => onOpen(item)}
//       onMouseEnter={(e) => {
//         e.currentTarget.style.transform = "translateY(-4px)";
//         e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,100,50,.12)";
//         e.currentTarget.style.borderColor = "#b0d4be";
//       }}
//       onMouseLeave={(e) => {
//         e.currentTarget.style.transform = "";
//         e.currentTarget.style.boxShadow = "";
//         e.currentTarget.style.borderColor = "#e4ede8";
//       }}
//     >
//       {/* Rasm — API dan */}
//       <div style={{ height: 160, background: "#f0f5f2", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", overflow: "hidden" }}>
//         {imgSrc
//           ? <img src={imgSrc} alt={item.title} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform .4s" }}
//             onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.06)"}
//             onMouseLeave={(e) => e.currentTarget.style.transform = ""}
//           />
//           : <span style={{ fontSize: 48 }}>🍽️</span>
//         }
//         {item.badge && (
//           <div style={{
//             position: "absolute", top: 10, left: 10,
//             background: "linear-gradient(135deg,#007840,#005c2e)",
//             color: "#fff", fontSize: 10, fontWeight: 700,
//             padding: "4px 10px", borderRadius: 12,
//             textTransform: "uppercase", letterSpacing: ".6px",
//           }}>{item.badge}</div>
//         )}
//       </div>
//       {/* Body */}
//       <div style={{ padding: 14, flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
//         <div style={{ fontSize: 14, fontWeight: 700, color: "#0a2416", lineHeight: 1.3 }}>{item.title}</div>
//         <div style={{
//           fontSize: 12, color: "#8aaa97", lineHeight: 1.5, flex: 1,
//           display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden",
//         }}>{item.desc}</div>
//         <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 8 }}>
//           <div style={{ fontSize: 16, fontWeight: 800, color: "#007840" }}>{formatPrice(item.dprice)} so'm</div>
//           <button
//             style={{
//               width: 34, height: 34, borderRadius: "50%",
//               background: "linear-gradient(135deg,#007840,#005c2e)",
//               border: "none", cursor: "pointer", color: "#fff", fontSize: 22,
//               display: "flex", alignItems: "center", justifyContent: "center",
//               boxShadow: "0 4px 12px rgba(0,100,50,.25)", transition: "all .18s",
//             }}
//             onClick={(e) => { e.stopPropagation(); onOpen(item); }}
//             onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.12)"; }}
//             onMouseLeave={(e) => { e.currentTarget.style.transform = ""; }}
//           >+</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// // ─── Ishlatish: haqiqiy loyihada faqat shu ikki komponentni import qiling ────
// //
// //   import { ProductModal, ProductCard } from './ProductModal'
// //
// //   // Mahsulot kartochkasi:
// //   <ProductCard item={food} onOpen={(item) => setSelected(item)} />
// //
// //   // Modal:
// //   {selected && (
// //     <ProductModal
// //       item={selected}
// //       allProducts={categories}   // redux yoki API dan kelgan barcha kategoriyalar
// //       onClose={() => setSelected(null)}
// //     />
// //   )}
// //
// // Rasmlar item.dlvimg va mod.buttonImageUrl orqali avtomatik ko'rsatiladi.
// // dynamicImg() funksiyasi NEXT_PUBLIC_IMAGE_BASE_URL env o'zgaruvchisini ham qo'llaydi.

// export default function ProductModal_Export({ item, allProducts, onClose }) {
//   return <ProductModal item={item} allProducts={allProducts} onClose={onClose} />;
// }

























