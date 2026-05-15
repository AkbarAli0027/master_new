// import React from 'react'
// import { Box, Button, Container, Grid, Typography } from '@mui/material'
// import cls from './Review.module.scss'
// import { btnText, menu } from '../../mock/menu'
// import { useRouter } from 'next/router'
// import { aboutInfo } from '../../mock/about'
// import Image from 'next/image'
// import notification from '../../public/images/svg/notification.svg'
// function Review() {
//   const { locale } = useRouter()
//   return (
//     <Box className={cls.wrapper}>
//       <Container>
//         <Box className={cls.review}>
//           <div className={cls.content}>
//             <div className={cls.img}>
//               <Image src={notification} alt='notification' />
//             </div>
//             <p className={cls.rewiev__text}>{menu[locale].review}</p>
//             <div className='form'>
//               <Box className={cls.inputGroup}>
//                 <input
//                   className={cls.input}
//                   type='text'
//                   placeholder='Your Email'
//                 />
//                 <button className={cls.button}>{btnText[locale].send}</button>
//               </Box>
//             </div>
//           </div>
//         </Box>
//       </Container>
//     </Box>
//   )
// }

// export default Review

import React, { useState } from 'react'
import { Box, Container, CircularProgress } from '@mui/material'
import { useRouter } from 'next/router'
import Image from 'next/image'
import { toast } from 'react-toastify'

import cls from './Review.module.scss'
import { btnText, inputText, menu } from '../../mock/menu'
import { requestV2 } from '../../utils/axios'
import notification from '../../public/images/svg/notification.svg'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function Review() {
  const { locale } = useRouter()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Email validatsiyasi
    if (!EMAIL_RE.test(email.trim())) {
      setError(inputText[locale].enterCorrectEmail)
      return
    }

    setError('')
    setLoading(true)

    try {
      await requestV2.post('/service/subscribe', { email: email.trim() })
      setSubmitted(true)
      
      const successMsg = {
        uz: "Muvaffaqiyatli obuna bo'ldingiz!",
        en: "You have successfully subscribed!",
        ru: "Вы успешно подписались!"
      }
      toast.success(successMsg[locale] || successMsg.ru)
      setEmail('')
    } catch {
      const errorMsg = {
        uz: "Xatolik yuz berdi. Qayta urinib ko'ring.",
        en: "Something went wrong. Please try again.",
        ru: "Произошла ошибка. Попробуйте ещё раз."
      }
      toast.error(errorMsg[locale] || errorMsg.ru)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box className={cls.wrapper}>
      <Container>
        <Box className={cls.review}>
          <div className={cls.content}>
            <div className={cls.img}>
              <Image src={notification} alt='notification' />
            </div>
            <p className={cls.rewiev__text}>{menu[locale].review}</p>
            
            <div className='form'>
              <form onSubmit={handleSubmit} noValidate>
                <Box className={cls.inputGroup}>
                  <div className={cls.inputWrap}>
                    <input
                      className={`${cls.input} ${error ? cls.inputError : ''}`}
                      type='email'
                      placeholder='Your Email'
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value)
                        if (error) setError('')
                      }}
                      disabled={loading || submitted}
                    />
                    {error && <span className={cls.errorMsg}>{error}</span>}
                  </div>
                  
                  <button
                    className={cls.button}
                    type='submit'
                    disabled={loading || submitted}
                  >
                    {loading ? (
                      <CircularProgress size={18} color='inherit' />
                    ) : (
                      btnText[locale].send
                    )}
                  </button>
                </Box>
              </form>
            </div>
          </div>
        </Box>
      </Container>
    </Box>
  )
}

export default Review