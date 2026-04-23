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
//         if (qty > 0) {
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




// YENDI UI_@2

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

// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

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
//       clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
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

// // ─── Step indicator — progress bar + pill tugmalar ────────────────────────────
// const StepIndicator = ({ groups, currentStep, completedSteps, onStepClick }) => (
//   <div style={{ padding: '14px 0 18px' }}>
//     {/* Progress chiziqlar */}
//     <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
//       {groups.map((_, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         return (
//           <div key={idx} style={{
//             flex: 1,
//             height: 4,
//             borderRadius: 4,
//             background: isCompleted ? '#007855' : isCurrent ? '#52c49a' : '#e0e0e0',
//             transition: 'all 0.3s ease',
//           }} />
//         )
//       })}
//     </div>

//     {/* Pill tugmalar — wrap bo'ladi */}
//     <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
//       {groups.map((group, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         const isLocked = idx > 0 && !completedSteps.includes(idx - 1) && !isCurrent

//         // "(Yasa Combo)" kabi qavs ichidagi matnni olib tashlaymiz
//         const shortName = group.name.replace(/\s*\([^)]*\)\s*/g, '').trim() || group.name

//         return (
//           <button
//             key={group.sku}
//             onClick={() => !isLocked && onStepClick(idx)}
//             style={{
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: 6,
//               padding: '6px 12px 6px 6px',
//               borderRadius: 24,
//               border: isCurrent
//                 ? '2px solid #007855'
//                 : isCompleted
//                 ? '2px solid #b2dfcf'
//                 : '2px solid #e8e8e8',
//               background: isCurrent ? '#007855' : isCompleted ? '#f0faf6' : '#f8f8f8',
//               cursor: isLocked ? 'default' : 'pointer',
//               opacity: isLocked ? 0.4 : 1,
//               transition: 'all 0.2s ease',
//               outline: 'none',
//               boxShadow: isCurrent ? '0 2px 10px rgba(0,120,85,0.25)' : 'none',
//             }}
//           >
//             {/* Raqam / check doira */}
//             <span style={{
//               width: 24, height: 24, borderRadius: '50%',
//               background: isCurrent ? 'rgba(255,255,255,0.2)' : isCompleted ? '#007855' : '#ddd',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               fontSize: 11, fontWeight: 800,
//               color: isCurrent ? '#fff' : isCompleted ? '#fff' : '#aaa',
//               flexShrink: 0, transition: 'all 0.2s',
//             }}>
//               {isCompleted ? (
//                 <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
//                   <path d="M1 4.5L4 7.5L10 1.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                 </svg>
//               ) : (idx + 1)}
//             </span>

//             {/* Qisqa nom */}
//             <span style={{
//               fontSize: 12, fontWeight: 600, lineHeight: 1.2,
//               color: isCurrent ? '#fff' : isCompleted ? '#007855' : '#aaa',
//               whiteSpace: 'nowrap',
//             }}>
//               {shortName}
//             </span>
//           </button>
//         )
//       })}
//     </div>
//   </div>
// )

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
//       ? totalInGroup < 5
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) onToggle(group.sku, mod.itemId)
//           else if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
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
//         <Box className={cls.modCardInfo} style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>{mod.name}</Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>min: {mod.itemMin} ta</Typography>
//           )}
//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)}</Typography>
//           )}
//         </Box>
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
//                 <button className={cls.modCounterBtn} onClick={(e) => { e.stopPropagation(); onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax) }}>−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}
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

// // ─── Tavsiya kartochkasi ───────────────────────────────────────────────────────
// const RecomCard = ({ recom, inCart, onAdd, onSubtract, onAddNew }) => {
//   const imgRef = useRef(null)
//   return (
//     <div style={{
//       background: '#fff',
//       borderRadius: 14,
//       border: '1.5px solid #f0f0f0',
//       padding: '12px 10px',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: 6,
//     }}>
//       <div style={{ width: 80, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//         <img
//           ref={imgRef}
//           src={dynamicImageLink(recom?.dlvimg)}
//           alt={recom.title}
//           style={{ width: 80, height: 70, objectFit: 'contain' }}
//         />
//       </div>
//       <Typography style={{
//         fontSize: 12, fontWeight: 600, color: '#111',
//         textAlign: 'center', lineHeight: 1.3,
//         display: '-webkit-box', WebkitLineClamp: 2,
//         WebkitBoxOrient: 'vertical', overflow: 'hidden',
//       }}>
//         {recom.title}
//       </Typography>
//       <Typography style={{ fontSize: 12, fontWeight: 700, color: '#007855' }}>
//         {recom?.dprice ? formatPrice(recom.dprice) : ''}
//       </Typography>
//       {inCart ? (
//         <div style={{
//           display: 'flex', alignItems: 'center',
//           border: '1.5px solid #007855', borderRadius: 20,
//           padding: '2px 4px', gap: 4,
//         }}>
//           <IconButton size="small" sx={{ p: '2px', color: '#007855' }} onClick={onSubtract}><MinusIcon /></IconButton>
//           <span style={{ fontSize: 13, fontWeight: 700, color: '#007855', minWidth: 16, textAlign: 'center' }}>{inCart.quantity}</span>
//           <IconButton size="small" sx={{ p: '2px', color: '#007855' }} onClick={onAdd}><PlusIcon /></IconButton>
//         </div>
//       ) : (
//         <button
//           onClick={() => onAddNew(imgRef.current)}
//           style={{
//             padding: '5px 12px', borderRadius: 16,
//             border: '1.5px solid #007855',
//             background: '#fff', color: '#007855',
//             fontWeight: 700, fontSize: 12,
//             cursor: 'pointer', transition: 'all 0.2s',
//           }}
//         >+ Qo'shish</button>
//       )}
//     </div>
//   )
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts, onClose }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})
//   const [currentStep, setCurrentStep] = useState(0)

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
//     setCurrentStep(0)
//   }, [item?.id])

//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   const getItemCount = useCallback((groupSku, itemId) =>
//     (selectedModifiers[groupSku] || {})[itemId] || 0,
//     [selectedModifiers]
//   )

//   const isStepComplete = useCallback((group) => {
//     const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
//     if (hasAllDefaults) return true
//     if (group.childHasOwn) {
//       return group.items.every((mod) => {
//         if (mod.itemDefault > 0 || mod.itemMin <= 0) return true
//         return getItemCount(group.sku, mod.itemId) >= mod.itemMin
//       })
//     } else {
//       if (group.groupMin <= 0) return true
//       return getGroupCount(group.sku) >= group.groupMin
//     }
//   }, [getGroupCount, getItemCount])

//   const completedSteps = useMemo(() => {
//     if (!isSpecialCategory) return []
//     return modifierGroups
//       .map((group, idx) => isStepComplete(group) ? idx : -1)
//       .filter(i => i !== -1)
//   }, [modifierGroups, isStepComplete, isSpecialCategory])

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
//     return modifierGroups.every((group) => isStepComplete(group))
//   }, [modifierGroups, isStepComplete, isSpecialCategory])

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

//   const handleNextStep = () => {
//     if (currentStep < modifierGroups.length - 1) {
//       setCurrentStep(currentStep + 1)
//     }
//   }

//   const buildSelectedModifiersList = useCallback(() => {
//     const result = []
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) result.push({ name: mod.name, qty, price: mod.price })
//       })
//     })
//     return result
//   }, [modifierGroups, selectedModifiers])

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     const selectedModList = buildSelectedModifiersList()
//     const instanceId = `${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
//     const cartEntry = {
//       ...item,
//       id: instanceId,
//       originalId: item.id,
//       dprice: String(Math.round(totalPrice)),
//       selectedModsList: selectedModList,
//       quantity: 1,
//     }
//     dispatch(addToCartAction(cartEntry))
//     flyToCart(mainImgRef.current)
//     if (onClose) onClose()
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//     if (onClose) onClose()
//   }

//   // Tavsiyalar — 4 ta, 2x2 grid
//   const recommendations = useMemo(() => {
//     if (!allProducts) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id && !f.modifier_groups?.length)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id])

//   const currentGroup = isSpecialCategory && modifierGroups.length > 0
//     ? modifierGroups[currentStep]
//     : null
//   const isCurrentStepDone = currentGroup ? isStepComplete(currentGroup) : false
//   const isLastStep = currentStep === modifierGroups.length - 1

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

//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>{formatPrice(totalPrice)}</Typography>
//           </Box>
//           {isSpecialCategory ? (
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

//         {/* ── STEP NAVIGATSIYA ── */}
//         {isSpecialCategory && modifierGroups.length > 1 && (
//           <StepIndicator
//             groups={modifierGroups}
//             currentStep={currentStep}
//             completedSteps={completedSteps}
//             onStepClick={setCurrentStep}
//           />
//         )}

//         {/* ── JORIY STEP MODIFIKATORLARI ── */}
//         {isSpecialCategory && currentGroup && (
//           <Box className={cls.modSection} style={{ marginBottom: 8 }}>
//             <Box className={cls.modGroupHeader}>
//               <Typography className={cls.modHeading}>{currentGroup.name}</Typography>
//               <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//                 {currentGroup.groupMax === 1 && (
//                   <span className={`${cls.modBadge} ${isCurrentStepDone ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//                     {isCurrentStepDone ? '✓ Tanlandi' : 'Birini tanlang'}
//                   </span>
//                 )}
//                 {isYasaCombo && currentGroup.groupMax > 1 && (() => {
//                   const cnt = getGroupCount(currentGroup.sku)
//                   return (
//                     <span className={cnt >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
//                       {cnt}/5 ta
//                     </span>
//                   )
//                 })()}
//                 {!isYasaCombo && currentGroup.groupMax !== 1 && currentGroup.groupMin > 0 && (
//                   <span className={`${cls.modBadge} ${isCurrentStepDone ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//                     {isCurrentStepDone ? '✓ Tanlandi' : `${getGroupCount(currentGroup.sku)}/${currentGroup.groupMin} tanlang`}
//                   </span>
//                 )}
//                 {!isYasaCombo && !currentGroup.childHasOwn && currentGroup.groupMax > 1 && (
//                   <span className={cls.modBadgeMax}>{getGroupCount(currentGroup.sku)}/{currentGroup.groupMax} ta</span>
//                 )}
//               </Box>
//             </Box>

//             <Box className={cls.modGrid}>
//               {currentGroup.items.map((mod) => (
//                 <ModifierCard
//                   key={mod.itemId}
//                   group={currentGroup}
//                   mod={mod}
//                   selectedModifiers={selectedModifiers}
//                   isYasaCombo={isYasaCombo}
//                   cls={cls}
//                   onToggle={handleToggleItem}
//                   onChangeQty={handleChangeQty}
//                 />
//               ))}
//             </Box>

//             {/* Keyingi step tugmasi */}
//             {!isLastStep && (
//               <button
//                 onClick={handleNextStep}
//                 disabled={!isCurrentStepDone}
//                 style={{
//                   marginTop: 16, width: '100%',
//                   padding: '13px 0', borderRadius: 14, border: 'none',
//                   background: isCurrentStepDone ? '#007855' : '#e0e0e0',
//                   color: isCurrentStepDone ? '#fff' : '#999',
//                   fontWeight: 700, fontSize: 15,
//                   cursor: isCurrentStepDone ? 'pointer' : 'not-allowed',
//                   transition: 'all 0.2s',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
//                 }}
//               >
//                 Keyingisi
//                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
//                   <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                 </svg>
//               </button>
//             )}
//           </Box>
//         )}

//         {/* ── 1 ta guruh bo'lsa — to'g'ridan ko'rsatish ── */}
//         {isSpecialCategory && modifierGroups.length === 1 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <Box className={cls.modGroupHeader}>
//                   <Typography className={cls.modHeading}>{group.name}</Typography>
//                 </Box>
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

//         {/* ── TAVSIYALAR — 2x2 grid, barcha modal uchun ── */}
//         {recommendations.length > 0 && (
//           <Box style={{ marginTop: 24 }}>
//             <Typography variant="h6" className={cls.recomHeading} style={{ marginBottom: 12 }}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <div style={{
//               display: 'grid',
//               gridTemplateColumns: '1fr 1fr',
//               gap: 10,
//             }}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id || c.originalId === recom.id)
//                 return (
//                   <RecomCard
//                     key={recom.id}
//                     recom={recom}
//                     inCart={inCart}
//                     onAdd={() => dispatch(addToCartAction(inCart))}
//                     onSubtract={() => {
//                       if (inCart?.quantity === 1) dispatch(removeFromCartAction(inCart))
//                       else dispatch(reduceCartItemQuantityAction(inCart))
//                     }}
//                     onAddNew={(imgEl) => {
//                       dispatch(addToCartAction(recom))
//                       flyToCart(imgEl)
//                     }}
//                   />
//                 )
//               })}
//             </div>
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

// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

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
//       clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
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

// // ─── Step indicator — progress bar + pill tugmalar ────────────────────────────
// const StepIndicator = ({ groups, currentStep, completedSteps, onStepClick }) => (
//   <div style={{ padding: '14px 0 18px' }}>
//     {/* Progress chiziqlar */}
//     <div style={{ display: 'flex', gap: 4, marginBottom: 14 }}>
//       {groups.map((_, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         return (
//           <div key={idx} style={{
//             flex: 1,
//             height: 4,
//             borderRadius: 4,
//             background: isCompleted ? '#007855' : isCurrent ? '#52c49a' : '#e0e0e0',
//             transition: 'all 0.3s ease',
//           }} />
//         )
//       })}
//     </div>

//     {/* Pill tugmalar — wrap bo'ladi */}
//     <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
//       {groups.map((group, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         const isLocked = idx > 0 && !completedSteps.includes(idx - 1) && !isCurrent

//         // "(Yasa Combo)" kabi qavs ichidagi matnni olib tashlaymiz
//         const shortName = group.name.replace(/\s*\([^)]*\)\s*/g, '').trim() || group.name

//         return (
//           <button
//             key={group.sku}
//             onClick={() => !isLocked && onStepClick(idx)}
//             style={{
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: 6,
//               padding: '6px 12px 6px 6px',
//               borderRadius: 24,
//               border: isCurrent
//                 ? '2px solid #007855'
//                 : isCompleted
//                 ? '2px solid #b2dfcf'
//                 : '2px solid #e8e8e8',
//               background: isCurrent ? '#007855' : isCompleted ? '#f0faf6' : '#f8f8f8',
//               cursor: isLocked ? 'default' : 'pointer',
//               opacity: isLocked ? 0.4 : 1,
//               transition: 'all 0.2s ease',
//               outline: 'none',
//               boxShadow: isCurrent ? '0 2px 10px rgba(0,120,85,0.25)' : 'none',
//             }}
//           >
//             {/* Raqam / check doira */}
//             <span style={{
//               width: 24, height: 24, borderRadius: '50%',
//               background: isCurrent ? 'rgba(255,255,255,0.2)' : isCompleted ? '#007855' : '#ddd',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               fontSize: 11, fontWeight: 800,
//               color: isCurrent ? '#fff' : isCompleted ? '#fff' : '#aaa',
//               flexShrink: 0, transition: 'all 0.2s',
//             }}>
//               {isCompleted ? (
//                 <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
//                   <path d="M1 4.5L4 7.5L10 1.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                 </svg>
//               ) : (idx + 1)}
//             </span>

//             {/* Qisqa nom */}
//             <span style={{
//               fontSize: 12, fontWeight: 600, lineHeight: 1.2,
//               color: isCurrent ? '#fff' : isCompleted ? '#007855' : '#aaa',
//               whiteSpace: 'nowrap',
//             }}>
//               {shortName}
//             </span>
//           </button>
//         )
//       })}
//     </div>
//   </div>
// )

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
//       ? totalInGroup < 5
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) onToggle(group.sku, mod.itemId)
//           else if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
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
//         <Box className={cls.modCardInfo} style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>{mod.name}</Typography>
//           {mod.itemMin > 0 && !isDefault && (
//             <Typography className={cls.modCardMinHint}>min: {mod.itemMin} ta</Typography>
//           )}
//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)}</Typography>
//           )}
//         </Box>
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
//                 <button className={cls.modCounterBtn} onClick={(e) => { e.stopPropagation(); onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax) }}>−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button
//                   className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`}
//                   onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}
//                 >+</button>
//               </>
//             ) : (
//               <button
//                 className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`}
//                 onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}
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

// // ─── Tavsiya kartochkasi ───────────────────────────────────────────────────────
// const RecomCard = ({ recom, inCart, onAdd, onSubtract, onAddNew }) => {
//   const imgRef = useRef(null)
//   return (
//     <div style={{
//       background: '#fff',
//       borderRadius: 14,
//       border: '1.5px solid #f0f0f0',
//       padding: '12px 10px',
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       gap: 6,
//     }}>
//       <div style={{ width: 80, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//         <img
//           ref={imgRef}
//           src={dynamicImageLink(recom?.dlvimg)}
//           alt={recom.title}
//           style={{ width: 80, height: 70, objectFit: 'contain' }}
//         />
//       </div>
//       <Typography style={{
//         fontSize: 12, fontWeight: 600, color: '#111',
//         textAlign: 'center', lineHeight: 1.3,
//         display: '-webkit-box', WebkitLineClamp: 2,
//         WebkitBoxOrient: 'vertical', overflow: 'hidden',
//       }}>
//         {recom.title}
//       </Typography>
//       <Typography style={{ fontSize: 12, fontWeight: 700, color: '#007855' }}>
//         {recom?.dprice ? formatPrice(recom.dprice) : ''}
//       </Typography>
//       {inCart ? (
//         <div style={{
//           display: 'inline-flex', alignItems: 'center',
//           border: '1.5px solid #007855', borderRadius: 20,
//           padding: '1px 3px', gap: 0,
//           height: 30,
//         }}>
//           <button
//             onClick={onSubtract}
//             style={{
//               width: 24, height: 24, borderRadius: '50%',
//               border: 'none', background: 'transparent',
//               color: '#007855', cursor: 'pointer',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               fontSize: 16, fontWeight: 700, lineHeight: 1,
//               padding: 0, flexShrink: 0,
//             }}
//           >−</button>
//           <span style={{
//             fontSize: 13, fontWeight: 700, color: '#007855',
//             minWidth: 20, textAlign: 'center', lineHeight: 1,
//           }}>{inCart.quantity}</span>
//           <button
//             onClick={onAdd}
//             style={{
//               width: 24, height: 24, borderRadius: '50%',
//               border: 'none', background: 'transparent',
//               color: '#007855', cursor: 'pointer',
//               display: 'flex', alignItems: 'center', justifyContent: 'center',
//               fontSize: 16, fontWeight: 700, lineHeight: 1,
//               padding: 0, flexShrink: 0,
//             }}
//           >+</button>
//         </div>
//       ) : (
//         <button
//           onClick={() => onAddNew(imgRef.current)}
//           style={{
//             padding: '5px 14px', borderRadius: 16,
//             border: '1.5px solid #007855',
//             background: '#fff', color: '#007855',
//             fontWeight: 700, fontSize: 12,
//             cursor: 'pointer', transition: 'all 0.2s',
//             height: 30,
//           }}
//         >+ Qo'shish</button>
//       )}
//     </div>
//   )
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts, onClose }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})
//   const [currentStep, setCurrentStep] = useState(0)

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
//     setCurrentStep(0)
//   }, [item?.id])

//   const getGroupCount = useCallback((groupSku) => {
//     const g = selectedModifiers[groupSku] || {}
//     return Object.values(g).reduce((s, v) => s + v, 0)
//   }, [selectedModifiers])

//   const getItemCount = useCallback((groupSku, itemId) =>
//     (selectedModifiers[groupSku] || {})[itemId] || 0,
//     [selectedModifiers]
//   )

//   const isStepComplete = useCallback((group) => {
//     const hasAllDefaults = group.items.every((mod) => mod.itemDefault > 0)
//     if (hasAllDefaults) return true
//     if (group.childHasOwn) {
//       return group.items.every((mod) => {
//         if (mod.itemDefault > 0 || mod.itemMin <= 0) return true
//         return getItemCount(group.sku, mod.itemId) >= mod.itemMin
//       })
//     } else {
//       if (group.groupMin <= 0) return true
//       return getGroupCount(group.sku) >= group.groupMin
//     }
//   }, [getGroupCount, getItemCount])

//   const completedSteps = useMemo(() => {
//     if (!isSpecialCategory) return []
//     return modifierGroups
//       .map((group, idx) => isStepComplete(group) ? idx : -1)
//       .filter(i => i !== -1)
//   }, [modifierGroups, isStepComplete, isSpecialCategory])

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
//     return modifierGroups.every((group) => isStepComplete(group))
//   }, [modifierGroups, isStepComplete, isSpecialCategory])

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

//   const handleNextStep = () => {
//     if (currentStep < modifierGroups.length - 1) {
//       setCurrentStep(currentStep + 1)
//     }
//   }

//   const buildSelectedModifiersList = useCallback(() => {
//     const result = []
//     modifierGroups.forEach((group) => {
//       const groupSel = selectedModifiers[group.sku] || {}
//       group.items.forEach((mod) => {
//         const qty = groupSel[mod.itemId] || 0
//         if (qty > 0) result.push({ name: mod.name, qty, price: mod.price })
//       })
//     })
//     return result
//   }, [modifierGroups, selectedModifiers])

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     const selectedModList = buildSelectedModifiersList()
//     const instanceId = `${item.id}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
//     const cartEntry = {
//       ...item,
//       id: instanceId,
//       originalId: item.id,
//       dprice: String(Math.round(totalPrice)),
//       selectedModsList: selectedModList,
//       quantity: 1,
//     }
//     dispatch(addToCartAction(cartEntry))
//     flyToCart(mainImgRef.current)
//     if (onClose) onClose()
//   }

//   const handleAddToCart = (e) => {
//     e.stopPropagation()
//     dispatch(addToCartAction(item))
//     flyToCart(mainImgRef.current)
//     if (onClose) onClose()
//   }

//   // Tavsiyalar — 4 ta, 2x2 grid
//   const recommendations = useMemo(() => {
//     if (!allProducts) return []
//     return allProducts
//       ?.flatMap((cat) => cat.foods || [])
//       ?.filter((f) => f.id !== item.id && !f.modifier_groups?.length)
//       ?.sort(() => 0.5 - Math.random())
//       ?.slice(0, 4)
//   }, [allProducts, item.id])

//   const currentGroup = isSpecialCategory && modifierGroups.length > 0
//     ? modifierGroups[currentStep]
//     : null
//   const isCurrentStepDone = currentGroup ? isStepComplete(currentGroup) : false
//   const isLastStep = currentStep === modifierGroups.length - 1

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

//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         {/* ── Narx + Tugma ── */}
//         <Box className={cls.modalFooter}>
//           <Box>
//             <Typography className={cls.modalPriceGreen}>{formatPrice(totalPrice)}</Typography>
//           </Box>
//           {isSpecialCategory ? (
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

//         {/* ── STEP NAVIGATSIYA ── */}
//         {isSpecialCategory && modifierGroups.length > 1 && (
//           <StepIndicator
//             groups={modifierGroups}
//             currentStep={currentStep}
//             completedSteps={completedSteps}
//             onStepClick={setCurrentStep}
//           />
//         )}

//         {/* ── JORIY STEP MODIFIKATORLARI ── */}
//         {isSpecialCategory && currentGroup && (
//           <Box className={cls.modSection} style={{ marginBottom: 8 }}>
//             <Box className={cls.modGroupHeader}>
//               <Typography className={cls.modHeading}>{currentGroup.name}</Typography>
//               <Box style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
//                 {currentGroup.groupMax === 1 && (
//                   <span className={`${cls.modBadge} ${isCurrentStepDone ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//                     {isCurrentStepDone ? '✓ Tanlandi' : 'Birini tanlang'}
//                   </span>
//                 )}
//                 {isYasaCombo && currentGroup.groupMax > 1 && (() => {
//                   const cnt = getGroupCount(currentGroup.sku)
//                   return (
//                     <span className={cnt >= 5 ? `${cls.modBadge} ${cls.modBadgeDone}` : cls.modBadgeMax}>
//                       {cnt}/5 ta
//                     </span>
//                   )
//                 })()}
//                 {!isYasaCombo && currentGroup.groupMax !== 1 && currentGroup.groupMin > 0 && (
//                   <span className={`${cls.modBadge} ${isCurrentStepDone ? cls.modBadgeDone : cls.modBadgeRequired}`}>
//                     {isCurrentStepDone ? '✓ Tanlandi' : `${getGroupCount(currentGroup.sku)}/${currentGroup.groupMin} tanlang`}
//                   </span>
//                 )}
//                 {!isYasaCombo && !currentGroup.childHasOwn && currentGroup.groupMax > 1 && (
//                   <span className={cls.modBadgeMax}>{getGroupCount(currentGroup.sku)}/{currentGroup.groupMax} ta</span>
//                 )}
//               </Box>
//             </Box>

//             <Box className={cls.modGrid}>
//               {currentGroup.items.map((mod) => (
//                 <ModifierCard
//                   key={mod.itemId}
//                   group={currentGroup}
//                   mod={mod}
//                   selectedModifiers={selectedModifiers}
//                   isYasaCombo={isYasaCombo}
//                   cls={cls}
//                   onToggle={handleToggleItem}
//                   onChangeQty={handleChangeQty}
//                 />
//               ))}
//             </Box>

//             {/* Keyingi step tugmasi */}
//             {!isLastStep && (
//               <button
//                 onClick={handleNextStep}
//                 disabled={!isCurrentStepDone}
//                 style={{
//                   marginTop: 16, width: '100%',
//                   padding: '13px 0', borderRadius: 14, border: 'none',
//                   background: isCurrentStepDone ? '#007855' : '#e0e0e0',
//                   color: isCurrentStepDone ? '#fff' : '#999',
//                   fontWeight: 700, fontSize: 15,
//                   cursor: isCurrentStepDone ? 'pointer' : 'not-allowed',
//                   transition: 'all 0.2s',
//                   display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
//                 }}
//               >
//                 Keyingisi
//                 <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
//                   <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//                 </svg>
//               </button>
//             )}
//           </Box>
//         )}

//         {/* ── 1 ta guruh bo'lsa — to'g'ridan ko'rsatish ── */}
//         {isSpecialCategory && modifierGroups.length === 1 && (
//           <Box className={cls.modifiersContainer}>
//             {modifierGroups.map((group) => (
//               <Box key={group.sku} className={cls.modSection}>
//                 <Box className={cls.modGroupHeader}>
//                   <Typography className={cls.modHeading}>{group.name}</Typography>
//                 </Box>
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

//         {/* ── TAVSIYALAR — 2x2 grid, barcha modal uchun ── */}
//         {recommendations.length > 0 && (
//           <Box style={{ marginTop: 24 }}>
//             <Typography variant="h6" className={cls.recomHeading} style={{ marginBottom: 12 }}>
//               Sizga tavsiya etamiz
//             </Typography>
//             <div style={{
//               display: 'grid',
//               gridTemplateColumns: '1fr 1fr',
//               gap: 10,
//             }}>
//               {recommendations.map((recom) => {
//                 const inCart = cartItems?.find((c) => c.id === recom.id || c.originalId === recom.id)
//                 return (
//                   <RecomCard
//                     key={recom.id}
//                     recom={recom}
//                     inCart={inCart}
//                     onAdd={() => dispatch(addToCartAction(inCart))}
//                     onSubtract={() => {
//                       if (inCart?.quantity === 1) dispatch(removeFromCartAction(inCart))
//                       else dispatch(reduceCartItemQuantityAction(inCart))
//                     }}
//                     onAddNew={(imgEl) => {
//                       dispatch(addToCartAction(recom))
//                       flyToCart(imgEl)
//                     }}
//                   />
//                 )
//               })}
//             </div>
//           </Box>
//         )}

//       </Box>
//     </Box>
//   )
// }











// import { Box, Typography } from '@mui/material'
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
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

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
//       clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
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

// // ─── Step indicator — Faqat progress bar (nomlarsiz) ───────────────────────────
// const StepIndicator = ({ groups, currentStep, completedSteps }) => (
//   <div style={{ padding: '14px 0 10px' }}>
//     <div style={{ display: 'flex', gap: 6 }}>
//       {groups.map((_, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         return (
//           <div key={idx} style={{
//             flex: 1,
//             height: 6,
//             borderRadius: 10,
//             background: isCompleted ? '#007855' : isCurrent ? '#52c49a' : '#e0e0e0',
//             transition: 'all 0.3s ease',
//           }} />
//         )
//       })}
//     </div>
//   </div>
// )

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
//       ? totalInGroup < 5
//       : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//     return (
//       <Box
//         className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//         onClick={() => {
//           if (isDefault) return
//           if (isRadio) onToggle(group.sku, mod.itemId)
//           else if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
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
//         <Box className={cls.modCardInfo} style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
//           <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>{mod.name}</Typography>
//           {!isDefault && mod.price > 0 && (
//             <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)}</Typography>
//           )}
//         </Box>
//         {isDefault ? (
//           <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#007855', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//             <svg width="12" height="10" viewBox="0 0 14 11" fill="none"><path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
//           </div>
//         ) : isRadio ? (
//           <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}>
//             {isSelected && <div className={cls.modRadioInner} />}
//           </div>
//         ) : (
//           <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//             {isSelected ? (
//               <>
//                 <button className={cls.modCounterBtn} onClick={(e) => { e.stopPropagation(); onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax) }}>−</button>
//                 <span className={cls.modCounterVal}>{qty}</span>
//                 <button className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`} onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}>+</button>
//               </>
//             ) : (
//               <button className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`} onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}>+</button>
//             )}
//           </div>
//         )}
//       </Box>
//     )
//   }
// )

// // ─── Tavsiya kartochkasi ───────────────────────────────────────────────────────
// const RecomCard = ({ recom, inCart, onAdd, onSubtract, onAddNew }) => {
//   const imgRef = useRef(null)
//   return (
//     <div style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #f0f0f0', padding: '12px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
//       <div style={{ width: 80, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//         <img ref={imgRef} src={dynamicImageLink(recom?.dlvimg)} alt={recom.title} style={{ width: 80, height: 70, objectFit: 'contain' }} />
//       </div>
//       <Typography style={{ fontSize: 12, fontWeight: 600, color: '#111', textAlign: 'center', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{recom.title}</Typography>
//       <Typography style={{ fontSize: 12, fontWeight: 700, color: '#007855' }}>{recom?.dprice ? formatPrice(recom.dprice) : ''}</Typography>
//       {inCart ? (
//         <div style={{ display: 'inline-flex', alignItems: 'center', border: '1.5px solid #007855', borderRadius: 20, padding: '1px 3px', height: 30 }}>
//           <button onClick={onSubtract} style={{ width: 24, height: 24, border: 'none', background: 'transparent', color: '#007855', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>−</button>
//           <span style={{ fontSize: 13, fontWeight: 700, color: '#007855', minWidth: 20, textAlign: 'center' }}>{inCart.quantity}</span>
//           <button onClick={onAdd} style={{ width: 24, height: 24, border: 'none', background: 'transparent', color: '#007855', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>+</button>
//         </div>
//       ) : (
//         <button onClick={() => onAddNew(imgRef.current)} style={{ padding: '5px 14px', borderRadius: 16, border: '1.5px solid #007855', background: '#fff', color: '#007855', fontWeight: 700, fontSize: 12, cursor: 'pointer', height: 30 }}>+ Qo'shish</button>
//       )}
//     </div>
//   )
// }

// // ─── Asosiy komponent ─────────────────────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts, onClose }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})
//   const [currentStep, setCurrentStep] = useState(0)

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
//       const items = (group.items || []).map((mod) => {
//         const matched = flatFoods.find((f) => f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim())
//         return {
//           itemId: mod.itemId || mod.sku,
//           sku: mod.sku,
//           name: mod.name,
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: mod.price ? parseFloat(mod.price) : 0,
//           itemMin: mod.restrictions?.minQuantity ?? 0,
//           itemMax: mod.restrictions?.maxQuantity ?? (groupMax === 1 ? 1 : 99),
//           itemDefault: mod.restrictions?.byDefault ?? 0,
//         }
//       })
//       return { sku: group.sku || group.name, name: group.name, groupMin, groupMax, items }
//     })
//   }, [item, allProducts])

//   useEffect(() => {
//     setSelectedModifiers(isYasaCombo ? {} : {})
//     setCurrentStep(0)
//   }, [item?.id])

//   const isStepComplete = useCallback((group) => {
//     const gSel = selectedModifiers[group.sku] || {}
//     const total = Object.values(gSel).reduce((s, v) => s + v, 0)
//     return group.groupMin <= 0 || total >= group.groupMin
//   }, [selectedModifiers])

//   const completedSteps = useMemo(() => {
//     return modifierGroups.map((g, i) => isStepComplete(g) ? i : -1).filter(i => i !== -1)
//   }, [modifierGroups, isStepComplete])

//   // Avtomatik o'tish logikasi
//   const autoNext = useCallback(() => {
//     if (currentStep < modifierGroups.length - 1) {
//       setTimeout(() => setCurrentStep(prev => prev + 1), 400)
//     }
//   }, [currentStep, modifierGroups.length])

//   const handleToggleItem = useCallback((groupSku, itemId) => {
//     setSelectedModifiers((prev) => ({ ...prev, [groupSku]: { [itemId]: 1 } }))
//     autoNext()
//   }, [autoNext])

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
//       if (delta > 0 && totalInGroup >= groupMax) return prev

//       const newState = { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }

//       // Agar guruh to'lgan bo'lsa (masalan 5/5), avtomatik o'tish
//       const newTotal = totalInGroup + delta
//       if (newTotal >= groupMax) autoNext()

//       return newState
//     })
//   }, [autoNext])

//   const isComboReady = useMemo(() => {
//     return modifierGroups.every((group) => isStepComplete(group))
//   }, [modifierGroups, isStepComplete])

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation()
//     if (!isComboReady) return
//     const selectedModList = []
//     modifierGroups.forEach(g => {
//       const sel = selectedModifiers[g.sku] || {}
//       g.items.forEach(m => { if(sel[m.itemId]) selectedModList.push({ name: m.name, qty: sel[m.itemId], price: m.price }) })
//     })
//     const totalPrice = (item?.dprice ? parseFloat(item.dprice) : 0) + selectedModList.reduce((a, b) => a + (b.price * b.qty), 0)
//     dispatch(addToCartAction({ ...item, id: `${item.id}_${Date.now()}`, originalId: item.id, dprice: String(totalPrice), selectedModsList: selectedModList, quantity: 1 }))
//     flyToCart(mainImgRef.current)
//     if (onClose) onClose()
//   }

//   const recommendations = useMemo(() => {
//     return allProducts?.flatMap(c => c.foods || [])?.filter(f => f.id !== item.id && !f.modifier_groups?.length)?.sort(() => 0.5 - Math.random())?.slice(0, 4) || []
//   }, [allProducts, item.id])

//   const currentGroup = isSpecialCategory && modifierGroups[currentStep]

//   return (
//     <Box className={cls.modalSplitLayout}>
//       <Box className={cls.modalLeftSticky}>
//         <img ref={mainImgRef} src={dynamicImageLink(item?.dlvimg)} alt={item?.title} style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }} />
//       </Box>

//       <Box className={cls.modalRightScroll}>
//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>{formatPrice(item?.dprice)}</Typography>
//           <button 
//             className={`${cls.productButton} ${isSpecialCategory && !isComboReady ? cls.productButtonDisabled : ''}`} 
//             onClick={isSpecialCategory ? handleAddComboToCart : () => { dispatch(addToCartAction(item)); flyToCart(mainImgRef.current); onClose(); }}
//             disabled={isSpecialCategory && !isComboReady}
//           >
//             {isSpecialCategory && !isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart}
//           </button>
//         </Box>

//         {isSpecialCategory && modifierGroups.length > 1 && (
//           <StepIndicator groups={modifierGroups} currentStep={currentStep} completedSteps={completedSteps} />
//         )}

//         {isSpecialCategory && currentGroup && (
//           <Box className={cls.modSection}>
//             <Box className={cls.modGroupHeader}>
//               <Typography className={cls.modHeading}>{currentGroup.name}</Typography>
//               <span className={cls.modBadgeMax}>
//                 {Object.values(selectedModifiers[currentGroup.sku] || {}).reduce((a, b) => a + b, 0)}/{currentGroup.groupMax} ta
//               </span>
//             </Box>
//             <Box className={cls.modGrid}>
//               {currentGroup.items.map((mod) => (
//                 <ModifierCard key={mod.itemId} group={currentGroup} mod={mod} selectedModifiers={selectedModifiers} isYasaCombo={isYasaCombo} cls={cls} onToggle={handleToggleItem} onChangeQty={handleChangeQty} />
//               ))}
//             </Box>
//           </Box>
//         )}

//         {recommendations.length > 0 && (
//           <Box style={{ marginTop: 24 }}>
//             <Typography variant="h6" className={cls.recomHeading} style={{ marginBottom: 12 }}>Sizga tavsiya etamiz</Typography>
//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//               {recommendations.map((recom) => (
//                 <RecomCard key={recom.id} recom={recom} inCart={cartItems?.find(c => c.originalId === recom.id || c.id === recom.id)} onAdd={() => dispatch(addToCartAction(recom))} onSubtract={() => dispatch(reduceCartItemQuantityAction(recom))} onAddNew={(img) => { dispatch(addToCartAction(recom)); flyToCart(img); }} />
//               ))}
//             </div>
//           </Box>
//         )}
//       </Box>
//     </Box>
//   )
// }






// import { Box, Typography } from '@mui/material'
// import Image from 'next/image'
// import { useMemo, useRef, useState, useCallback, useEffect, memo } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { btnText } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import {
//   addToCartAction,
//   reduceCartItemQuantityAction,
// } from '../../store/actions/cartActions/cartActions'
// import { numberToPrice } from '../../utils/numberToPrice'
// import dynamicImageLink from '../../utils/dynamicImageLink'

// function formatPrice(price) {
//   if (!price && price !== 0) return '0'
//   const num = Math.round(parseFloat(price))
//   if (isNaN(num)) return '0'
//   return numberToPrice(String(num))
// }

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
//       clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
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

// // ─── Step indicator ───────────────────────────────────────────────────────────
// const StepIndicator = ({ groups, currentStep, completedSteps, onStepClick }) => (
//   <div style={{ padding: '14px 0 10px' }}>
//     <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
//       {groups.map((_, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         return (
//           <div key={idx} style={{
//             flex: 1,
//             height: 6,
//             borderRadius: 10,
//             background: isCompleted ? '#007855' : isCurrent ? '#52c49a' : '#e0e0e0',
//             transition: 'all 0.3s ease',
//           }} />
//         )
//       })}
//     </div>
//     <div style={{ display: 'flex', gap: 10 }}>
//       {groups.map((_, idx) => {
//         const isCompleted = completedSteps.includes(idx)
//         const isCurrent = currentStep === idx
//         const isClickable = idx === 0 || completedSteps.includes(idx - 1) || isCompleted
//         return (
//           <button
//             key={idx}
//             disabled={!isClickable}
//             onClick={() => isClickable && onStepClick(idx)}
//             style={{
//               width: 32, height: 32, borderRadius: '50%',
//               border: isCurrent ? '2px solid #007855' : '1px solid #e0e0e0',
//               background: isCurrent ? '#007855' : isCompleted ? '#f0faf6' : '#fff',
//               color: isCurrent ? '#fff' : isCompleted ? '#007855' : '#999',
//               fontWeight: 700, fontSize: 14,
//               cursor: isClickable ? 'pointer' : 'not-allowed',
//               opacity: isClickable ? 1 : 0.4,
//               display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease',
//             }}
//           >
//             {isCompleted && !isCurrent ? (
//               <svg width="12" height="10" viewBox="0 0 14 11" fill="none">
//                 <path d="M1 5L5 9L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             ) : (idx + 1)}
//           </button>
//         )
//       })}
//     </div>
//   </div>
// )

// // ─── ModifierCard ─────────────────────────────────────────────────────────────
// const ModifierCard = memo(({ group, mod, selectedModifiers, isYasaCombo, cls, onToggle, onChangeQty }) => {
//   const groupSel = selectedModifiers[group.sku] || {}
//   const qty = groupSel[mod.itemId] || 0
//   const isSelected = qty > 0
//   const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//   const isRadio = group.groupMax === 1
//   const isDefault = mod.itemDefault > 0
//   const canAdd = isRadio ? true : isYasaCombo ? totalInGroup < 5 : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

//   return (
//     <Box
//       className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
//       onClick={() => {
//         if (isDefault) return
//         if (isRadio) onToggle(group.sku, mod.itemId)
//         else if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
//       }}
//       style={{ cursor: isDefault ? 'default' : 'pointer' }}
//     >
//       <div className={cls.modCardImg}>
//         {mod.dlvimg ? (
//           <Image loader={() => dynamicImageLink(mod.dlvimg)} src={dynamicImageLink(mod.dlvimg)} alt={mod.name} width={64} height={64} unoptimized style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
//         ) : (<span style={{ fontSize: 28 }}>🍽️</span>)}
//       </div>
//       <Box className={cls.modCardInfo} style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
//         <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>{mod.name}</Typography>
//         {!isDefault && mod.price > 0 && <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)}</Typography>}
//       </Box>
//       {isDefault ? (
//         <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#007855', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//           <svg width="12" height="10" viewBox="0 0 14 11" fill="none"><path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
//         </div>
//       ) : isRadio ? (
//         <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}><>{isSelected && <div className={cls.modRadioInner} />}</></div>
//       ) : (
//         <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
//           {isSelected ? (
//             <>
//               <button className={cls.modCounterBtn} onClick={(e) => { e.stopPropagation(); onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax) }}>−</button>
//               <span className={cls.modCounterVal}>{qty}</span>
//               <button className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`} onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}>+</button>
//             </>
//           ) : (
//             <button className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`} onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}>+</button>
//           )}
//         </div>
//       )}
//     </Box>
//   )
// })

// // ─── Tavsiya kartochkasi (RecomCard) ──────────────────────────────────────────
// const RecomCard = ({ recom, inCart, onAdd, onSubtract, onAddNew }) => {
//   const imgRef = useRef(null)
//   return (
//     <div style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #f0f0f0', padding: '12px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
//       <div style={{ width: 80, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
//         <img ref={imgRef} src={dynamicImageLink(recom?.dlvimg)} alt={recom.title} style={{ width: 80, height: 70, objectFit: 'contain' }} />
//       </div>
//       <Typography style={{ fontSize: 12, fontWeight: 600, color: '#111', textAlign: 'center', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{recom.title}</Typography>
//       <Typography style={{ fontSize: 12, fontWeight: 700, color: '#007855' }}>{recom?.dprice ? formatPrice(recom.dprice) : ''}</Typography>
//       {inCart ? (
//         <div style={{ display: 'inline-flex', alignItems: 'center', border: '1.5px solid #007855', borderRadius: 20, padding: '1px 3px', height: 30 }}>
//           <button onClick={onSubtract} style={{ width: 24, height: 24, border: 'none', background: 'transparent', color: '#007855', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>−</button>
//           <span style={{ fontSize: 13, fontWeight: 700, color: '#007855', minWidth: 20, textAlign: 'center' }}>{inCart.quantity}</span>
//           <button onClick={onAdd} style={{ width: 24, height: 24, border: 'none', background: 'transparent', color: '#007855', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>+</button>
//         </div>
//       ) : (
//         <button onClick={() => onAddNew(imgRef.current)} style={{ padding: '5px 14px', borderRadius: 16, border: '1.5px solid #007855', background: '#fff', color: '#007855', fontWeight: 700, fontSize: 12, cursor: 'pointer', height: 30 }}>+ Qo'shish</button>
//       )}
//     </div>
//   )
// }

// // ─── Asosiy ProductModal Komponenti ──────────────────────────────────────────
// export default function ProductModal({ item, cls, allProducts, onClose }) {
//   const dispatch = useDispatch()
//   const { locale } = useRouter()
//   const { cartItems } = useSelector((s) => s.cart)
//   const mainImgRef = useRef(null)

//   const [selectedModifiers, setSelectedModifiers] = useState({})
//   const [currentStep, setCurrentStep] = useState(0)

//   const isSpecialCategory = useMemo(() => item?.modifier_groups?.length > 0, [item])
//   const isYasaCombo = useMemo(() => {
//     const title = item?.title?.toLowerCase() || ''; const sku = item?.sku?.toLowerCase() || '';
//     return title.includes('яса') || title.includes('yasa') || sku.includes('yasa')
//   }, [item])

//   const modifierGroups = useMemo(() => {
//     if (!item?.modifier_groups?.length) return []
//     const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []
//     return item.modifier_groups.map((group) => {
//       const gMin = group.restrictions?.minQuantity ?? 0; const gMax = group.restrictions?.maxQuantity ?? 1
//       const items = (group.items || []).map((mod) => {
//         const matched = flatFoods.find((f) => f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim())
//         return {
//           itemId: mod.itemId || mod.sku, sku: mod.sku, name: mod.name,
//           dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
//           price: mod.price ? parseFloat(mod.price) : 0,
//           itemMin: mod.restrictions?.minQuantity ?? 0,
//           itemMax: mod.restrictions?.maxQuantity ?? (gMax === 1 ? 1 : 99),
//           itemDefault: mod.restrictions?.byDefault ?? 0,
//         }
//       })
//       return { sku: group.sku || group.name, name: group.name, groupMin: gMin, groupMax: gMax, items }
//     })
//   }, [item, allProducts])

//   // AVTOMATIK TANLANGAN MODIFIKATORLARNI YUKLASH
//   useEffect(() => {
//     const initialSelection = {}
//     modifierGroups.forEach(group => {
//       const defaults = {}
//       group.items.forEach(m => { if (m.itemDefault > 0) defaults[m.itemId] = m.itemDefault })
//       if (Object.keys(defaults).length > 0) initialSelection[group.sku] = defaults
//     })
//     setSelectedModifiers(initialSelection)

//     // Agar birinchi guruh allaqachon to'la bo'lsa (va u radio bo'lmasa), keyingisiga o'tmay turaveradi
//     // Lekin Savatga qo'shish tugmasi isComboReady orqali tekshiriladi
//     setCurrentStep(0)
//   }, [item?.id, modifierGroups])

//   const isStepComplete = useCallback((group) => {
//     const gSel = selectedModifiers[group.sku] || {}
//     const total = Object.values(gSel).reduce((s, v) => s + v, 0)
//     return group.groupMin <= 0 || total >= group.groupMin
//   }, [selectedModifiers])

//   const completedSteps = useMemo(() => {
//     return modifierGroups.map((g, i) => isStepComplete(g) ? i : -1).filter(i => i !== -1)
//   }, [modifierGroups, isStepComplete])

//   const autoNext = useCallback(() => {
//     if (currentStep < modifierGroups.length - 1) {
//       setTimeout(() => setCurrentStep(prev => prev + 1), 400)
//     }
//   }, [currentStep, modifierGroups.length])

//   const handleToggleItem = useCallback((groupSku, itemId) => {
//     setSelectedModifiers((prev) => ({ ...prev, [groupSku]: { [itemId]: 1 } }))
//     autoNext()
//   }, [autoNext])

//   const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
//     setSelectedModifiers((prev) => {
//       const groupSel = { ...(prev[groupSku] || {}) }
//       const currentQty = groupSel[itemId] || 0
//       const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
//       const newQty = currentQty + delta
//       if (newQty <= 0) { const { [itemId]: _, ...rest } = groupSel; return { ...prev, [groupSku]: rest } }
//       if (delta > 0 && totalInGroup >= groupMax) return prev
//       const newState = { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
//       if (totalInGroup + delta >= groupMax) autoNext()
//       return newState
//     })
//   }, [autoNext])

//   const isComboReady = useMemo(() => {
//     if (!isSpecialCategory) return true
//     return modifierGroups.every((group) => isStepComplete(group))
//   }, [isSpecialCategory, modifierGroups, isStepComplete])

//   const handleAddComboToCart = (e) => {
//     e.stopPropagation(); if (!isComboReady) return
//     const modList = []
//     modifierGroups.forEach(g => {
//       const sel = selectedModifiers[g.sku] || {}
//       g.items.forEach(m => { if (sel[m.itemId]) modList.push({ name: m.name, qty: sel[m.itemId], price: m.price }) })
//     })
//     const totalPrice = (item?.dprice ? parseFloat(item.dprice) : 0) + modList.reduce((a, b) => a + (b.price * b.qty), 0)
//     dispatch(addToCartAction({ ...item, id: `${item.id}_${Date.now()}`, originalId: item.id, dprice: String(totalPrice), selectedModsList: modList, quantity: 1 }))
//     flyToCart(mainImgRef.current); if (onClose) onClose()
//   }

//   const recommendations = useMemo(() => {
//     return allProducts?.flatMap(c => c.foods || [])?.filter(f => f.id !== item.id && !f.modifier_groups?.length)?.sort(() => 0.5 - Math.random())?.slice(0, 4) || []
//   }, [allProducts, item.id])

//   const currentGroup = isSpecialCategory && modifierGroups[currentStep]

//   return (
//     <Box className={cls.modalSplitLayout}>
//       <Box className={cls.modalLeftSticky}>
//         <img ref={mainImgRef} src={dynamicImageLink(item?.dlvimg)} alt={item?.title} style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }} />
//       </Box>

//       <Box className={cls.modalRightScroll}>
//         <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
//         <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

//         <Box className={cls.modalFooter}>
//           <Typography className={cls.modalPriceGreen}>{formatPrice(item?.dprice)}</Typography>
//           <button
//             className={`${cls.productButton} ${isSpecialCategory && !isComboReady ? cls.productButtonDisabled : ''}`}
//             onClick={isSpecialCategory ? handleAddComboToCart : () => { dispatch(addToCartAction(item)); flyToCart(mainImgRef.current); onClose(); }}
//             disabled={isSpecialCategory && !isComboReady}
//           >
//             {isSpecialCategory && !isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart}
//           </button>
//         </Box>

//         {isSpecialCategory && modifierGroups.length > 1 && (
//           <StepIndicator groups={modifierGroups} currentStep={currentStep} completedSteps={completedSteps} onStepClick={setCurrentStep} />
//         )}

//         {isSpecialCategory && currentGroup && (
//           <Box className={cls.modSection}>
//             <Box className={cls.modGroupHeader}>
//               <Typography className={cls.modHeading}>{currentGroup.name}</Typography>
//               <span className={cls.modBadgeMax}>
//                 {Object.values(selectedModifiers[currentGroup.sku] || {}).reduce((a, b) => a + b, 0)}/{currentGroup.groupMax} ta
//               </span>
//             </Box>
//             <Box className={cls.modGrid}>
//               {currentGroup.items.map((mod) => (
//                 <ModifierCard key={mod.itemId} group={currentGroup} mod={mod} selectedModifiers={selectedModifiers} isYasaCombo={isYasaCombo} cls={cls} onToggle={handleToggleItem} onChangeQty={handleChangeQty} />
//               ))}
//             </Box>
//           </Box>
//         )}

//         {recommendations.length > 0 && (
//           <Box style={{ marginTop: 24 }}>
//             <Typography variant="h6" className={cls.recomHeading} style={{ marginBottom: 12 }}>Sizga tavsiya etamiz</Typography>
//             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
//               {recommendations.map((recom) => (
//                 <RecomCard key={recom.id} recom={recom} inCart={cartItems?.find(c => (c.originalId || c.id) === recom.id)} onAdd={() => dispatch(addToCartAction(recom))} onSubtract={() => dispatch(reduceCartItemQuantityAction(recom))} onAddNew={(img) => { dispatch(addToCartAction(recom)); flyToCart(img); }} />
//               ))}
//             </div>
//           </Box>
//         )}
//       </Box>
//     </Box>
//   )
// }




import { Box, Typography } from '@mui/material'
import Image from 'next/image'
import { useMemo, useRef, useState, useCallback, useEffect, memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { btnText } from '../../mock/menu'
import { useRouter } from 'next/router'
import {
  addToCartAction,
  reduceCartItemQuantityAction,
} from '../../store/actions/cartActions/cartActions'
import { numberToPrice } from '../../utils/numberToPrice'
import dynamicImageLink from '../../utils/dynamicImageLink'

function formatPrice(price) {
  if (!price && price !== 0) return '0'
  const num = Math.round(parseFloat(price))
  if (isNaN(num)) return '0'
  return numberToPrice(String(num))
}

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
      clone.style.transition = 'transform 0.7s cubic-bezier(0.25,0.46,0.45,0.94),opacity 0.6s ease'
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

// ─── Step indicator ───────────────────────────────────────────────────────────
const StepIndicator = ({ groups, currentStep, completedSteps, onStepClick }) => (
  <div style={{ padding: '14px 0 10px' }}>
    <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
      {groups.map((_, idx) => {
        const isCompleted = completedSteps.includes(idx)
        const isCurrent = currentStep === idx
        return (
          <div key={idx} style={{
            flex: 1,
            height: 6,
            borderRadius: 10,
            background: isCompleted ? '#007855' : isCurrent ? '#52c49a' : '#e0e0e0',
            transition: 'all 0.3s ease',
          }} />
        )
      })}
    </div>
    <div style={{ display: 'flex', gap: 10 }}>
      {groups.map((_, idx) => {
        const isCompleted = completedSteps.includes(idx)
        const isCurrent = currentStep === idx
        const isClickable = idx === 0 || completedSteps.includes(idx - 1) || isCompleted
        return (
          <button
            key={idx}
            disabled={!isClickable}
            onClick={() => isClickable && onStepClick(idx)}
            style={{
              width: 32, height: 32, borderRadius: '50%',
              border: isCurrent ? '2px solid #007855' : '1px solid #e0e0e0',
              background: isCurrent ? '#007855' : isCompleted ? '#f0faf6' : '#fff',
              color: isCurrent ? '#fff' : isCompleted ? '#007855' : '#999',
              fontWeight: 700, fontSize: 14,
              cursor: isClickable ? 'pointer' : 'not-allowed',
              opacity: isClickable ? 1 : 0.4,
              display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease',
            }}
          >
            {isCompleted && !isCurrent ? (
              <svg width="12" height="10" viewBox="0 0 14 11" fill="none">
                <path d="M1 5L5 9L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : (idx + 1)}
          </button>
        )
      })}
    </div>
  </div>
)

// ─── ModifierCard ─────────────────────────────────────────────────────────────
const ModifierCard = memo(({ group, mod, selectedModifiers, isYasaCombo, cls, onToggle, onChangeQty }) => {
  const groupSel = selectedModifiers[group.sku] || {}
  const qty = groupSel[mod.itemId] || 0
  const isSelected = qty > 0
  const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
  const isRadio = group.groupMax === 1
  const isDefault = mod.itemDefault > 0
  const canAdd = isRadio ? true : isYasaCombo ? totalInGroup < 5 : totalInGroup < group.groupMax && (mod.itemMax === 0 || qty < mod.itemMax)

  return (
    <Box
      className={`${cls.modifierCard} ${isSelected ? cls.modifierCardSelected : ''}`}
      onClick={() => {
        if (isDefault) return
        if (isRadio) onToggle(group.sku, mod.itemId)
        else if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax)
      }}
      style={{ cursor: isDefault ? 'default' : 'pointer' }}
    >
      <div className={cls.modCardImg}>
        {mod.dlvimg ? (
          <Image loader={() => dynamicImageLink(mod.dlvimg)} src={dynamicImageLink(mod.dlvimg)} alt={mod.name} width={64} height={64} unoptimized style={{ objectFit: 'contain', width: '100%', height: '100%' }} />
        ) : (<span style={{ fontSize: 28 }}>🍽️</span>)}
      </div>
      <Box className={cls.modCardInfo} style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
        <Typography className={cls.modCardTitle} style={{ textAlign: 'center' }}>{mod.name}</Typography>
        {!isDefault && mod.price > 0 && <Typography className={cls.modCardPrice}>+{formatPrice(mod.price)}</Typography>}
      </Box>
      {isDefault ? (
        <div style={{ width: 24, height: 24, borderRadius: '50%', background: '#007855', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="12" height="10" viewBox="0 0 14 11" fill="none"><path d="M1 5L5 9L13 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      ) : isRadio ? (
        <div className={`${cls.modRadio} ${isSelected ? cls.modRadioActive : ''}`}><>{isSelected && <div className={cls.modRadioInner} />}</></div>
      ) : (
        <div className={cls.modCounter} onClick={(e) => e.stopPropagation()}>
          {isSelected ? (
            <>
              <button className={cls.modCounterBtn} onClick={(e) => { e.stopPropagation(); onChangeQty(group.sku, mod.itemId, -1, group.groupMax, mod.itemMax) }}>−</button>
              <span className={cls.modCounterVal}>{qty}</span>
              <button className={`${cls.modCounterBtn} ${!canAdd ? cls.modCounterBtnDisabled : ''}`} onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}>+</button>
            </>
          ) : (
            <button className={`${cls.modAddBtn} ${!canAdd ? cls.modAddBtnDisabled : ''}`} onClick={(e) => { e.stopPropagation(); if (canAdd) onChangeQty(group.sku, mod.itemId, 1, group.groupMax, mod.itemMax) }}>+</button>
          )}
        </div>
      )}
    </Box>
  )
})

// ─── Tavsiya kartochkasi (RecomCard) ──────────────────────────────────────────
const RecomCard = ({ recom, inCart, onAdd, onSubtract, onAddNew }) => {
  const imgRef = useRef(null)
  return (
    <div style={{ background: '#fff', borderRadius: 14, border: '1.5px solid #f0f0f0', padding: '12px 10px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <div style={{ width: 80, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img ref={imgRef} src={dynamicImageLink(recom?.dlvimg)} alt={recom.title} style={{ width: 80, height: 70, objectFit: 'contain' }} />
      </div>
      <Typography style={{ fontSize: 12, fontWeight: 600, color: '#111', textAlign: 'center', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{recom.title}</Typography>
      <Typography style={{ fontSize: 12, fontWeight: 700, color: '#007855' }}>{recom?.dprice ? formatPrice(recom.dprice) : ''}</Typography>
      {inCart ? (
        <div style={{ display: 'inline-flex', alignItems: 'center', border: '1.5px solid #007855', borderRadius: 20, padding: '1px 3px', height: 30 }}>
          <button onClick={onSubtract} style={{ width: 24, height: 24, border: 'none', background: 'transparent', color: '#007855', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>−</button>
          <span style={{ fontSize: 13, fontWeight: 700, color: '#007855', minWidth: 20, textAlign: 'center' }}>{inCart.quantity}</span>
          <button onClick={onAdd} style={{ width: 24, height: 24, border: 'none', background: 'transparent', color: '#007855', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>+</button>
        </div>
      ) : (
        <button onClick={() => onAddNew(imgRef.current)} style={{ padding: '5px 14px', borderRadius: 16, border: '1.5px solid #007855', background: '#fff', color: '#007855', fontWeight: 700, fontSize: 12, cursor: 'pointer', height: 30 }}>+ Qo'shish</button>
      )}
    </div>
  )
}

// ─── Asosiy ProductModal Komponenti ──────────────────────────────────────────
export default function ProductModal({ item, cls, allProducts, onClose }) {
  const dispatch = useDispatch()
  const { locale } = useRouter()
  const { cartItems } = useSelector((s) => s.cart)
  const mainImgRef = useRef(null)

  const [selectedModifiers, setSelectedModifiers] = useState({})
  const [currentStep, setCurrentStep] = useState(0)

  const isSpecialCategory = useMemo(() => item?.modifier_groups?.length > 0, [item])
  const isYasaCombo = useMemo(() => {
    const title = item?.title?.toLowerCase() || ''; const sku = item?.sku?.toLowerCase() || '';
    return title.includes('яса') || title.includes('yasa') || sku.includes('yasa')
  }, [item])

  const modifierGroups = useMemo(() => {
    if (!item?.modifier_groups?.length) return []
    const flatFoods = allProducts?.flatMap((cat) => cat.foods || []) || []
    return item.modifier_groups.map((group) => {
      const gMin = group.restrictions?.minQuantity ?? 0; const gMax = group.restrictions?.maxQuantity ?? 1
      const items = (group.items || []).map((mod) => {
        const matched = flatFoods.find((f) => f.title?.toLowerCase().trim() === mod.name?.toLowerCase().trim())
        return {
          itemId: mod.itemId || mod.sku, sku: mod.sku, name: mod.name,
          dlvimg: mod.buttonImageUrl || matched?.dlvimg || matched?.img || '',
          price: mod.price ? parseFloat(mod.price) : 0,
          itemMin: mod.restrictions?.minQuantity ?? 0,
          itemMax: mod.restrictions?.maxQuantity ?? (gMax === 1 ? 1 : 99),
          itemDefault: mod.restrictions?.byDefault ?? 0,
        }
      })
      return { sku: group.sku || group.name, name: group.name, groupMin: gMin, groupMax: gMax, items }
    })
  }, [item, allProducts])

  // DINAMIK NARX HISOBLASH
  const displayPrice = useMemo(() => {
    const basePrice = item?.dprice ? parseFloat(item.dprice) : 0
    let modifiersTotal = 0

    Object.keys(selectedModifiers).forEach((groupSku) => {
      const group = modifierGroups.find(g => g.sku === groupSku)
      if (group) {
        Object.entries(selectedModifiers[groupSku]).forEach(([itemId, qty]) => {
          const modifier = group.items.find(m => m.itemId === itemId)
          if (modifier) {
            modifiersTotal += (modifier.price * qty)
          }
        })
      }
    })
    return basePrice + modifiersTotal
  }, [item, selectedModifiers, modifierGroups])

  // AVTOMATIK TANLANGAN MODIFIKATORLARNI YUKLASH
  useEffect(() => {
    const initialSelection = {}
    modifierGroups.forEach(group => {
      const defaults = {}
      group.items.forEach(m => { if (m.itemDefault > 0) defaults[m.itemId] = m.itemDefault })
      if (Object.keys(defaults).length > 0) initialSelection[group.sku] = defaults
    })
    setSelectedModifiers(initialSelection)
    setCurrentStep(0)
  }, [item?.id, modifierGroups])

  const isStepComplete = useCallback((group) => {
    const gSel = selectedModifiers[group.sku] || {}
    const total = Object.values(gSel).reduce((s, v) => s + v, 0)
    return group.groupMin <= 0 || total >= group.groupMin
  }, [selectedModifiers])

  const completedSteps = useMemo(() => {
    return modifierGroups.map((g, i) => isStepComplete(g) ? i : -1).filter(i => i !== -1)
  }, [modifierGroups, isStepComplete])

  const autoNext = useCallback(() => {
    if (currentStep < modifierGroups.length - 1) {
      setTimeout(() => setCurrentStep(prev => prev + 1), 400)
    }
  }, [currentStep, modifierGroups.length])

  const handleToggleItem = useCallback((groupSku, itemId) => {
    setSelectedModifiers((prev) => ({ ...prev, [groupSku]: { [itemId]: 1 } }))
    autoNext()
  }, [autoNext])

  const handleChangeQty = useCallback((groupSku, itemId, delta, groupMax, itemMax) => {
    setSelectedModifiers((prev) => {
      const groupSel = { ...(prev[groupSku] || {}) }
      const currentQty = groupSel[itemId] || 0
      const totalInGroup = Object.values(groupSel).reduce((s, v) => s + v, 0)
      const newQty = currentQty + delta
      if (newQty <= 0) { const { [itemId]: _, ...rest } = groupSel; return { ...prev, [groupSku]: rest } }
      if (delta > 0 && totalInGroup >= groupMax) return prev
      const newState = { ...prev, [groupSku]: { ...groupSel, [itemId]: newQty } }
      if (totalInGroup + delta >= groupMax) autoNext()
      return newState
    })
  }, [autoNext])

  const isComboReady = useMemo(() => {
    if (!isSpecialCategory) return true
    return modifierGroups.every((group) => isStepComplete(group))
  }, [isSpecialCategory, modifierGroups, isStepComplete])

  const handleAddComboToCart = (e) => {
    e.stopPropagation(); if (!isComboReady) return
    const modList = []
    modifierGroups.forEach(g => {
      const sel = selectedModifiers[g.sku] || {}
      g.items.forEach(m => { if (sel[m.itemId]) modList.push({ name: m.name, qty: sel[m.itemId], price: m.price }) })
    })
    dispatch(addToCartAction({ ...item, id: `${item.id}_${Date.now()}`, originalId: item.id, dprice: String(displayPrice), selectedModsList: modList, quantity: 1 }))
    flyToCart(mainImgRef.current); if (onClose) onClose()
  }

  const recommendations = useMemo(() => {
    return allProducts?.flatMap(c => c.foods || [])?.filter(f => f.id !== item.id && !f.modifier_groups?.length)?.sort(() => 0.5 - Math.random())?.slice(0, 4) || []
  }, [allProducts, item.id])

  const currentGroup = isSpecialCategory && modifierGroups[currentStep]

  return (
    <Box className={cls.modalSplitLayout}>
      <Box className={cls.modalLeftSticky}>
        <img ref={mainImgRef} src={dynamicImageLink(item?.dlvimg)} alt={item?.title} style={{ width: '100%', maxWidth: 400, height: 'auto', objectFit: 'contain' }} />
      </Box>

      <Box className={cls.modalRightScroll}>
        <Typography className={cls.modalTitle} variant="h4">{item?.title}</Typography>
        <Typography className={cls.modalDescription} dangerouslySetInnerHTML={{ __html: item?.desc }} />

        <Box className={cls.modalFooter}>
          {/* DISPLAYPRICE ISHLATILDI */}
          <Typography className={cls.modalPriceGreen}>{formatPrice(displayPrice)}</Typography>
          <button
            className={`${cls.productButton} ${isSpecialCategory && !isComboReady ? cls.productButtonDisabled : ''}`}
            onClick={isSpecialCategory ? handleAddComboToCart : () => { dispatch(addToCartAction(item)); flyToCart(mainImgRef.current); onClose(); }}
            disabled={isSpecialCategory && !isComboReady}
          >
            {isSpecialCategory && !isComboReady ? 'Tanlang...' : btnText[locale]?.addToCart}
          </button>
        </Box>

        {isSpecialCategory && modifierGroups.length > 1 && (
          <StepIndicator groups={modifierGroups} currentStep={currentStep} completedSteps={completedSteps} onStepClick={setCurrentStep} />
        )}

        {isSpecialCategory && currentGroup && (
          <Box className={cls.modSection}>
            <Box className={cls.modGroupHeader}>
              <Typography className={cls.modHeading}>{currentGroup.name}</Typography>
              <span className={cls.modBadgeMax}>
                {Object.values(selectedModifiers[currentGroup.sku] || {}).reduce((a, b) => a + b, 0)}/{currentGroup.groupMax} ta
              </span>
            </Box>
            <Box className={cls.modGrid}>
              {currentGroup.items.map((mod) => (
                <ModifierCard key={mod.itemId} group={currentGroup} mod={mod} selectedModifiers={selectedModifiers} isYasaCombo={isYasaCombo} cls={cls} onToggle={handleToggleItem} onChangeQty={handleChangeQty} />
              ))}
            </Box>
          </Box>
        )}

        {recommendations.length > 0 && (
          <Box style={{ marginTop: 24 }}>
            <Typography variant="h6" className={cls.recomHeading} style={{ marginBottom: 12 }}>Sizga tavsiya etamiz</Typography>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {recommendations.map((recom) => (
                <RecomCard key={recom.id} recom={recom} inCart={cartItems?.find(c => (c.originalId || c.id) === recom.id)} onAdd={() => dispatch(addToCartAction(recom))} onSubtract={() => dispatch(reduceCartItemQuantityAction(recom))} onAddNew={(img) => { dispatch(addToCartAction(recom)); flyToCart(img); }} />
              ))}
            </div>
          </Box>
        )}
      </Box>
    </Box>
  )
}