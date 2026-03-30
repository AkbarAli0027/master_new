// //!  type of property is string
// const strapiTranslater = (data, property, locale) => {
//   if (locale != 'ru') {
//     return data[`${property}_${locale}`]
//   } else {
//     return data?.[property]
//   }
// }
// export default strapiTranslater









//!  type of property is string
const strapiTranslater = (data, property, locale) => {
  // ✅ data null/undefined bo'lsa crash qilmaydi
  if (!data) return null

  if (locale != 'ru') {
    return data[`${property}_${locale}`] ?? null
  } else {
    return data?.[property] ?? null
  }
}

export default strapiTranslater