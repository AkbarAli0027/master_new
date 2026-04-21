// import React, { useState } from 'react'
// import { requestAxios, requestV2 } from '../../utils/axios'
// import VerificationInput from 'react-verification-input'
// import { setCookie } from 'nookies'
// import { toast } from 'react-toastify'
// import {
//   DialogActions,
//   DialogContent,
//   Typography,
//   Box,
//   DialogTitle,
// } from '@mui/material'
// import CloseIconEffect from '../CloseIcon/CloseIcon'
// import CircularProgress from '@mui/material/CircularProgress'
// import { useRouter } from 'next/router'
// import { menu } from '../../mock/menu'
// import { makeStyles } from '@mui/styles'
// import cls from './CheckCode.module.scss'
// import Countdown from 'react-countdown'

// const useStyles = makeStyles(() => ({
//   paper: {
//     borderRadius: '0',
//   },
// }))

// function CheckCode(props) {
//   const { onClose, setOpenLoginDialog, data, setData, message } = props
//   const router = useRouter()
//   const { locale } = router
//   const [isLogin, setLogin] = useState(false)
//   const [isLoading, setIsLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [isDisabled, setIsDisabled] = useState(true)
//   const [timer, setTimer] = useState(Date.now() + 59 * 1000)
//   const [err, setErr] = useState()

//   const sms = data.sms
//   const phoneNumber = data.phone.split('+')[1]

//   const renderer = ({ seconds, completed }) => {
//     if (completed) {
//       // Render a complete state
//       setIsDisabled(false)
//       return ''
//     } else {
//       // Render a countdown
//       return <span style={{ color: 'tomato' }}>{seconds ? seconds : '59'}</span>
//     }
//   }
//   const getPhoneNumber = () => {
//     setIsLoading(true)
//     requestAxios
//       .get(`/client/${phoneNumber}`)
//       .then((res) => {
//         if (!res.errorMessage) {
//           setLogin(true)
//           setCookie({}, 'client_id', res.client.id, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           setCookie({}, 'client_phone_number', res.client.phoneNumber, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           router.push('/orders')
//           //window.location.reload()
//           setOpenLoginDialog(false)
//         } else {
//           toast.error(`${menu[locale].notFound}`)
//           setOpenLoginDialog(true)
//         }
//       })
//       .catch((err) => console.log(err))
//       .finally(() => {
//         setIsLoading(false)
//       })
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     if (sms.length !== 4) {
//       setError('Пожалуйста, правильно введите код из sms')
//     } else {
//       setIsLoading(true)
//       requestV2
//         .post('/service/client-auth', {
//           phone: phoneNumber,
//           code: sms,
//         })
//         .then((res) => {
//           if (res.code === 400) {
//             setErr(res?.message)
//           } else {
//             setCookie({}, 'token', res.data, {
//               path: '/',
//               maxAge: 30 * 24 * 60 * 60,
//             })
//             setOpenLoginDialog(false)
//             window.location.reload()
//           }
//         })
//         .catch(() => {
//           setError('Пожалуйста, правильно введите код из sms')
//         })
//         .finally(() => {
//           setIsLoading(false)
//         })
//     }
//   }

//   const reSendSms = () => {
//     setIsLoading(true)
//     setTimer(Date.now() + 59 * 1000)
//     requestAxios
//       .post('/client/sendsms', {
//         phoneNumber,
//       })
//       .then((res) => setIsDisabled(true))
//       .finally(() => setIsLoading(false))
//   }

//   return (
//     <Box sx={{ paddingTop: 0 }}>
//       <DialogTitle className={cls.title}>
//         <CloseIconEffect onClick={onClose} />
//         <Typography
//           variant={`h1`}
//           sx={{
//             fontWeight: '700',
//             fontSize: '30px',
//             lineHeight: '30px',
//             marginBottom: '0px',
//           }}
//         >
//           {menu[locale].typeCodeMessage}
//         </Typography>
//         <Typography padding={'20px 4px 0'} color={`red`}>
//           {/* Не пришло sms? Запросить повторно можно через{' '}
//               <Countdown date={timer} renderer={renderer} /> */}
//           {err ? err : ``}
//         </Typography>
//       </DialogTitle>
//       <form onSubmit={handleSubmit}>
//         <DialogContent
//           sx={{
//             padding: 0,
//             paddingBottom: 2,
//             display: 'flex',
//             justifyContent: 'center',
//           }}
//         >
//           <VerificationInput
//             removeDefaultStyles
//             autoFocus
//             value={data.sms}
//             validChars='0-9'
//             length={4}
//             onChange={(e) =>
//               setData({
//                 ...data,
//                 sms: e.replace(/ /g, ''),
//               })
//             }
//             classNames={{
//               container: 'container',
//               character: error ? 'characterError' : 'character',
//               characterInactive: 'character--inactive',
//               characterSelected: 'character--selected',
//             }}
//           />
//         </DialogContent>
//         {error && (
//           <Typography color={'tomato'} textAlign='center'>
//             {error}
//           </Typography>
//         )}

//         <button className='confirm-btn' type='submit'>
//           {isLoading ? (
//             <CircularProgress color='inherit' size={18} />
//           ) : (
//             `${menu[locale].confirm}`
//           )}
//         </button>

//         {/* <button
//           disabled={isDisabled}
//           onClick={reSendSms}
//           className={isDisabled ? 'disabledBtn' : 'btn'}
//           type='button'
//         >

//           wefwe
//           {isLoading ? (
//             <CircularProgress color='inherit' size={18} />
//           ) : (
//             `${menu[locale].sendCodeAgain}`
//           )}
//         </button> */}
//         <Typography
//           textAlign={'center'}
//           fontWeight={500}
//           padding={'10px 5px 0'}
//         >
//           {message}
//         </Typography>
//         {/* {isDisabled ? (
//           locale === 'uz' ? (
//             <Typography textAlign={'center'} padding={'30px 55px 0'}>
//               SMS qabul qilinmadimi?{' '}
//               <Countdown date={timer} renderer={renderer} /> dan keyin qayta
//               so`rashingiz mumkin
//             </Typography>
//           ) : (
//             <>
         

            
//             </>
//           )
//         ) : null} */}
//       </form>
//     </Box>
//   )
// }

// export default CheckCode



// import React, { useState, useRef } from 'react'
// import { requestAxios, requestV2 } from '../../utils/axios'
// import { setCookie } from 'nookies'
// import { toast } from 'react-toastify'
// import { Typography, Box } from '@mui/material'
// import CircularProgress from '@mui/material/CircularProgress'
// import { useRouter } from 'next/router'
// import { menu } from '../../mock/menu'
// import cls from './CheckCode.module.scss'
// import Countdown from 'react-countdown'
// import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
// import SmsRoundedIcon from '@mui/icons-material/SmsRounded'

// function CheckCode(props) {
//   const { onClose, setOpenLoginDialog, data, setData, message } = props
//   const router = useRouter()
//   const { locale } = router

//   const [isLoading, setIsLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [errMsg, setErrMsg] = useState('')
//   const [isDisabled, setIsDisabled] = useState(true)
//   const [timer, setTimer] = useState(Date.now() + 59 * 1000)
//   const [digits, setDigits] = useState(['', '', '', ''])

//   const inputRefs = [useRef(), useRef(), useRef(), useRef()]

//   const phoneNumber = data.phone?.split('+')[1] || data.phone
//   const phoneDisplay = data.phone?.startsWith('+') ? data.phone : `+${data.phone}`

//   // ─── Raqam kiritish ───────────────────────────────────────────
//   const handleDigit = (index, value) => {
//     const val = value.replace(/\D/g, '').slice(-1)
//     const newDigits = [...digits]
//     newDigits[index] = val
//     setDigits(newDigits)
//     setError('')

//     if (val && index < 3) {
//       inputRefs[index + 1].current?.focus()
//     }

//     const code = newDigits.join('')
//     if (code.length === 4) {
//       setTimeout(() => submitCode(code), 100)
//     }
//   }

//   // ─── Backspace ────────────────────────────────────────────────
//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace' && !digits[index] && index > 0) {
//       inputRefs[index - 1].current?.focus()
//     }
//   }

//   // ─── Paste ───────────────────────────────────────────────────
//   const handlePaste = (e) => {
//     e.preventDefault()
//     const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
//     if (pasted.length === 4) {
//       const newDigits = pasted.split('')
//       setDigits(newDigits)
//       inputRefs[3].current?.focus()
//       setTimeout(() => submitCode(pasted), 100)
//     }
//   }

//   // ─── Submit ───────────────────────────────────────────────────
//   const submitCode = (code) => {
//     if (!code || code.length !== 4) {
//       setError("To'liq kodni kiriting")
//       return
//     }
//     setIsLoading(true)
//     requestV2
//       .post('/service/client-auth', {
//         phone: phoneNumber,
//         code,
//       })
//       .then((res) => {
//         if (res.code === 400) {
//           setErrMsg(res?.message || '')
//           setError("Kod noto'g'ri. Qayta urinib ko'ring")
//           setDigits(['', '', '', ''])
//           setTimeout(() => inputRefs[0].current?.focus(), 50)
//         } else {
//           setCookie({}, 'token', res.data, {
//             path: '/',
//             maxAge: 30 * 24 * 60 * 60,
//           })
//           setOpenLoginDialog(false)
//           window.location.reload()
//         }
//       })
//       .catch(() => {
//         setError("Kod noto'g'ri. Qayta urinib ko'ring")
//         setDigits(['', '', '', ''])
//         setTimeout(() => inputRefs[0].current?.focus(), 50)
//       })
//       .finally(() => setIsLoading(false))
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     submitCode(digits.join(''))
//   }

//   // ─── Qayta yuborish ───────────────────────────────────────────
//   const reSendSms = () => {
//     setIsLoading(true)
//     setIsDisabled(true)
//     setTimer(Date.now() + 59 * 1000)
//     setDigits(['', '', '', ''])
//     setError('')
//     setErrMsg('')
//     setTimeout(() => inputRefs[0].current?.focus(), 50)

//     requestAxios
//       .post('/client/sendsms', { phoneNumber })
//       .then(() => toast.success('SMS qayta yuborildi'))
//       .catch(() => toast.error('Xatolik yuz berdi'))
//       .finally(() => setIsLoading(false))
//   }

//   const renderer = ({ seconds, completed }) => {
//     if (completed) {
//       setIsDisabled(false)
//       return null
//     }
//     return (
//       <span className={cls.timerText}>
//         {String(seconds).padStart(2, '0')}s
//       </span>
//     )
//   }

//   const isComplete = digits.join('').length === 4

//   return (
//     <Box className={cls.wrapper}>

//       {/* ── X tugmasi ── */}
//       <button className={cls.closeBtn} onClick={onClose} type="button">
//         <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
//       </button>

//       {/* ── Icon ── */}
//       <div className={cls.iconBox}>
//         <SmsRoundedIcon style={{ fontSize: 32, color: '#007855' }} />
//       </div>

//       {/* ── Sarlavha ── */}
//       <Typography className={cls.title}>
//         {menu[locale]?.typeCodeMessage || 'Kodni kiriting'}
//       </Typography>

//       {/* ── Subtitle ── */}
//       <Typography className={cls.subtitle}>
//         <span>{phoneDisplay}</span> raqamiga yuborilgan
//         <br />4 xonali kodni kiriting
//       </Typography>

//       {/* ── Form ── */}
//       <form onSubmit={handleSubmit} style={{ width: '100%' }}>

//         {/* ── 4 ta input ── */}
//         <div className={cls.inputsRow}>
//           {digits.map((digit, index) => (
//             <input
//               key={index}
//               ref={inputRefs[index]}
//               type="text"
//               inputMode="numeric"
//               maxLength={1}
//               value={digit}
//               onChange={(e) => handleDigit(index, e.target.value)}
//               onKeyDown={(e) => handleKeyDown(index, e)}
//               onPaste={handlePaste}
//               autoFocus={index === 0}
//               className={`${cls.digitInput} ${error ? cls.error : ''}`}
//               style={{
//                 textAlign: 'center',
//                 lineHeight: 'normal',
//                 padding: '0 0 2px 0',
//               }}
//             />
//           ))}
//         </div>

//         {/* ── Xato ── */}
//         <div className={cls.errorText}>
//           {error || errMsg || ''}
//         </div>

//         {/* ── Tasdiqlash tugmasi ── */}
//         <button
//           className={cls.submitBtn}
//           type="submit"
//           disabled={isLoading || !isComplete}
//         >
//           {isLoading
//             ? <CircularProgress color="inherit" size={20} />
//             : (menu[locale]?.confirm || 'Tasdiqlash')
//           }
//         </button>

//         {/* ── Qayta yuborish ── */}
//         <div className={cls.resendRow}>
//           <span>SMS kelmadimi?</span>
//           {isDisabled ? (
//             <span>
//               <Countdown date={timer} renderer={renderer} />
//               {' '}dan keyin qayta so&apos;rang
//             </span>
//           ) : (
//             <button
//               type="button"
//               className={cls.resendBtn}
//               onClick={reSendSms}
//               disabled={isLoading}
//             >
//               Qayta yuborish
//             </button>
//           )}
//         </div>

//         {/* ── Qo'shimcha xabar ── */}
//         {message && (
//           <Typography className={cls.message}>
//             {message}
//           </Typography>
//         )}
//       </form>
//     </Box>
//   )
// }

// export default CheckCode





import React, { useState, useRef } from 'react'
import { requestV2 } from '../../utils/axios'
import { setCookie } from 'nookies'
import { toast } from 'react-toastify'
import { Typography, Box } from '@mui/material'
import CircularProgress from '@mui/material/CircularProgress'
import { useRouter } from 'next/router'
import { menu } from '../../mock/menu'
import cls from './CheckCode.module.scss'
import Countdown from 'react-countdown'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import SmsRoundedIcon from '@mui/icons-material/SmsRounded'

function CheckCode(props) {
  const { onClose, setOpenLoginDialog, data, setData, message } = props
  const router = useRouter()
  const { locale } = router

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [errMsg, setErrMsg] = useState('')
  const [isDisabled, setIsDisabled] = useState(true)
  const [timer, setTimer] = useState(Date.now() + 59 * 1000)
  const [digits, setDigits] = useState(['', '', '', ''])

  const inputRefs = [useRef(), useRef(), useRef(), useRef()]

  const phoneNumber = data.phone?.split('+')[1] || data.phone
  const phoneDisplay = data.phone?.startsWith('+') ? data.phone : `+${data.phone}`

  // ─── Raqam kiritish ───────────────────────────────────────────
  const handleDigit = (index, value) => {
    const val = value.replace(/\D/g, '').slice(-1)
    const newDigits = [...digits]
    newDigits[index] = val
    setDigits(newDigits)
    setError('')

    if (val && index < 3) {
      inputRefs[index + 1].current?.focus()
    }

    const code = newDigits.join('')
    if (code.length === 4) {
      setTimeout(() => submitCode(code), 100)
    }
  }

  // ─── Backspace ────────────────────────────────────────────────
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs[index - 1].current?.focus()
    }
  }

  // ─── Paste ───────────────────────────────────────────────────
  const handlePaste = (e) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 4)
    if (pasted.length === 4) {
      const newDigits = pasted.split('')
      setDigits(newDigits)
      inputRefs[3].current?.focus()
      setTimeout(() => submitCode(pasted), 100)
    }
  }

  // ─── Submit ───────────────────────────────────────────────────
  const submitCode = (code) => {
    if (!code || code.length !== 4) {
      setError("To'liq kodni kiriting")
      return
    }
    setIsLoading(true)
    requestV2
      .post('/service/client-auth', {
        phone: phoneNumber,
        code,
      })
      .then((res) => {
        if (res.code === 400) {
          setErrMsg(res?.message || '')
          setError("Kod noto'g'ri. Qayta urinib ko'ring")
          setDigits(['', '', '', ''])
          setTimeout(() => inputRefs[0].current?.focus(), 50)
        } else {
          setCookie({}, 'token', res.data, {
            path: '/',
            maxAge: 30 * 24 * 60 * 60,
          })
          setOpenLoginDialog(false)
          window.location.reload()
        }
      })
      .catch(() => {
        setError("Kod noto'g'ri. Qayta urinib ko'ring")
        setDigits(['', '', '', ''])
        setTimeout(() => inputRefs[0].current?.focus(), 50)
      })
      .finally(() => setIsLoading(false))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    submitCode(digits.join(''))
  }

  // ─── Qayta yuborish ───────────────────────────────────────────
  // ✅ TUZATISH: requestAxios → requestV2, endpoint ham /service/client-auth ga o'zgartirildi
  const reSendSms = () => {
    setIsLoading(true)
    setIsDisabled(true)
    setTimer(Date.now() + 59 * 1000)
    setDigits(['', '', '', ''])
    setError('')
    setErrMsg('')
    setTimeout(() => inputRefs[0].current?.focus(), 50)

    requestV2
      .post('/service/client-auth', { phone: phoneNumber })
      .then(() => toast.success('SMS qayta yuborildi'))
      .catch(() => toast.error('Xatolik yuz berdi'))
      .finally(() => setIsLoading(false))
  }

  const renderer = ({ seconds, completed }) => {
    if (completed) {
      setIsDisabled(false)
      return null
    }
    return (
      <span className={cls.timerText}>
        {String(seconds).padStart(2, '0')}s
      </span>
    )
  }

  const isComplete = digits.join('').length === 4

  return (
    <Box className={cls.wrapper}>

      {/* ── X tugmasi ── */}
      <button className={cls.closeBtn} onClick={onClose} type="button">
        <CloseRoundedIcon style={{ fontSize: 18, color: '#444' }} />
      </button>

      {/* ── Icon ── */}
      <div className={cls.iconBox}>
        <SmsRoundedIcon style={{ fontSize: 32, color: '#007855' }} />
      </div>

      {/* ── Sarlavha ── */}
      <Typography className={cls.title}>
        {menu[locale]?.typeCodeMessage || 'Kodni kiriting'}
      </Typography>

      {/* ── Subtitle ── */}
      <Typography className={cls.subtitle}>
        <span>{phoneDisplay}</span> raqamiga yuborilgan
        <br />4 xonali kodni kiriting
      </Typography>

      {/* ── Form ── */}
      <form onSubmit={handleSubmit} style={{ width: '100%' }}>

        {/* ── 4 ta input ── */}
        <div className={cls.inputsRow}>
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={inputRefs[index]}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigit(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              onPaste={handlePaste}
              autoFocus={index === 0}
              className={`${cls.digitInput} ${error ? cls.error : ''}`}
              style={{
                textAlign: 'center',
                lineHeight: 'normal',
                padding: '0 0 2px 0',
              }}
            />
          ))}
        </div>

        {/* ── Xato ── */}
        <div className={cls.errorText}>
          {error || errMsg || ''}
        </div>

        {/* ── Tasdiqlash tugmasi ── */}
        <button
          className={cls.submitBtn}
          type="submit"
          disabled={isLoading || !isComplete}
        >
          {isLoading
            ? <CircularProgress color="inherit" size={20} />
            : (menu[locale]?.confirm || 'Tasdiqlash')
          }
        </button>

        {/* ── Qayta yuborish ── */}
        <div className={cls.resendRow}>
          <span>SMS kelmadimi?</span>
          {isDisabled ? (
            <span>
              <Countdown date={timer} renderer={renderer} />
              {' '}dan keyin qayta so&apos;rang
            </span>
          ) : (
            <button
              type="button"
              className={cls.resendBtn}
              onClick={reSendSms}
              disabled={isLoading}
            >
              Qayta yuborish
            </button>
          )}
        </div>

        {/* ── Qo'shimcha xabar ── */}
        {message && (
          <Typography className={cls.message}>
            {message}
          </Typography>
        )}
      </form>
    </Box>
  )
}

export default CheckCode