// import React, { useState } from 'react'
// import { Container, Grid, Typography, Dialog } from '@mui/material'
// import cls from './Products.module.scss'
// import ProductInfo from '../ProductInfo/ProductInfo'
// import ProductItem from '../ProductItem/ProductItem'
// import { motion } from 'framer-motion'
// import CloseIconEffect from '../CloseIcon/CloseIcon'
// import ProductModal from './ProductModal'

// function Product({ products }) {
//   const [productItem, setProductItem] = useState(null)
//   const [productModalItem, setProductModalItem] = useState(null)

//   const handleClose = () => {
//     setProductItem(null)
//   }

//   return (
//     <motion.div exit={{ opacity: 0 }}>
//       <div className={cls.root} id='productRoot'>
//         <Container className={cls.productContainer} maxWidth='xl'>
//           {products?.map((product) => (
//             <section
//               key={product?.id}
//               className={cls.product}
//               id={product?.title}
//             >
//               <Typography
//                 variant='h2'
//                 className={cls.productTitle}
//               >
//                 {product?.title}
//               </Typography>

//               <Grid container className={cls.productSection}>
//                 {product?.foods
//                   ?.filter((data) =>
//                     !data?.title.includes('Детский сок Dena')
//                   )
//                   .map((item) => (
//                     <Grid
//                       className={cls.productItem}
//                       item
//                       xl={3}
//                       xs={6}
//                       md={3}
//                       key={item.id}
//                     >
//                       <ProductItem
//                         item={item}
//                         cls={cls}
//                         setProductModalItem={setProductModalItem}
//                       />
//                     </Grid>
//                   ))}
//               </Grid>
//             </section>
//           ))}
//         </Container>

//         {/* ASOSIY MODAL */}
//         {!!productModalItem && (
//           <Dialog
//             open={Boolean(productModalItem)}
//             onClose={() => setProductModalItem(null)}
//             className={cls.dialogCustom}
//             scroll='body'
//           >
//             <div
//               className={cls.closeButtonInside}
//               onClick={() => setProductModalItem(null)}
//             >
//               <CloseIconEffect />
//             </div>

//             <ProductModal
//               item={productModalItem}
//               cls={cls}
//               allProducts={products}
//             />
//           </Dialog>
//         )}

//         {/* Eski ProductInfo (zaxira) */}
//         {!!productItem && (
//           <ProductInfo
//             open={!!productItem}
//             onClose={handleClose}
//             data={productItem}
//           />
//         )}
//       </div>
//     </motion.div>
//   )
// }

// export default Product





import React, { useState } from 'react'
import { Container, Grid, Typography, Dialog } from '@mui/material'
import cls from './Products.module.scss'
import ProductInfo from '../ProductInfo/ProductInfo'
import ProductItem from '../ProductItem/ProductItem'
import { motion } from 'framer-motion'
import CloseIconEffect from '../CloseIcon/CloseIcon'
import ProductModal from './ProductModal'

function Product({ products }) {
  const [productItem, setProductItem] = useState(null)
  const [productModalItem, setProductModalItem] = useState(null)

  const handleClose = () => {
    setProductItem(null)
  }

  const handleModalClose = () => {
    setProductModalItem(null)
  }

  return (
    <motion.div exit={{ opacity: 0 }}>
      <div className={cls.root} id='productRoot'>
        <Container className={cls.productContainer} maxWidth='xl'>
          {products?.map((product) => (
            <section
              key={product?.id}
              className={cls.product}
              id={product?.title}
            >
              <Typography variant='h2' className={cls.productTitle}>
                {product?.title}
              </Typography>

              <Grid container className={cls.productSection}>
                {product?.foods
                  ?.filter((data) => !data?.title.includes('Детский сок Dena'))
                  .map((item) => (
                    <Grid
                      className={cls.productItem}
                      item
                      xl={3}
                      xs={6}
                      md={3}
                      key={item.id}
                    >
                      <ProductItem
                        item={item}
                        cls={cls}
                        setProductModalItem={setProductModalItem}
                      />
                    </Grid>
                  ))}
              </Grid>
            </section>
          ))}
        </Container>

        {/* ASOSIY MODAL */}
        {!!productModalItem && (
          <Dialog
            open={Boolean(productModalItem)}
            onClose={handleModalClose}
            className={cls.dialogCustom}
            scroll='body'
          >
            <div
              className={cls.closeButtonInside}
              onClick={handleModalClose}
            >
              <CloseIconEffect />
            </div>

            <ProductModal
              item={productModalItem}
              cls={cls}
              allProducts={products}
              onClose={handleModalClose}
            />
          </Dialog>
        )}

        {/* Eski ProductInfo (zaxira) */}
        {!!productItem && (
          <ProductInfo
            open={!!productItem}
            onClose={handleClose}
            data={productItem}
          />
        )}
      </div>
    </motion.div>
  )
}

export default Product