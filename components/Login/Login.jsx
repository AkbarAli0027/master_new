
// import React, { useState } from 'react'
// import { Dialog, Box } from '@mui/material'
// import SignUp from '../SignUp/SignUp'
// import CheckCode from '../CheckCode/CheckCode'

// // Login.jsx ichida taxminan 14-qator
// function Login(props) {
//   const {
//     open,
//     onClose,
//     setOpenLoginDialog,
//     isCheckCode,
//     setIsCheckCode,
//     // Agar data kelmasa, bo'sh obyekt sifatida qabul qilamiz
//     data = { phone: '', fullName: '', sms: '' },
//     setData,
//   } = props

//   // ... qolgan kodlar

//   const [message, setMessage] = useState('')

//   return (
//     <Dialog
//       open={open}
//       onClose={onClose}
//       id="loginDialog"
//       BackdropProps={{
//         style: { backgroundColor: 'rgba(0,0,0,0.8)' },
//       }}
//       PaperProps={{
//         sx: {
//           borderRadius: '20px', // yumaloq burchak
//           border: '2px solid #129900', // modal border
//           width: '400px',
//           // maxWidth: '430px',
//           height: '520px',
//           overflow: 'hidden',
//         },
//       }}
//     >
//       <Box
//         sx={{
//           margin: 4,
//           '@media (max-width: 800px)': {
//             margin: 2,
//           },
//         }}
//       >
//         {isCheckCode ? (
//           <CheckCode
//             onClose={onClose}
//             setOpenLoginDialog={setOpenLoginDialog}
//             data={data}
//             setData={setData}
//             message={message}
//           />
//         ) : (
//           <SignUp
//             onClose={onClose}
//             setIsCheckCode={setIsCheckCode}
//             data={data}
//             setData={setData}
//             setMessage={setMessage}
//           />
//         )}
//       </Box>
//     </Dialog>
//   )
// }

// export default Login

import React, { useState } from 'react'
import { Dialog, Box, useMediaQuery, useTheme } from '@mui/material'
import SignUp from '../SignUp/SignUp'
import CheckCode from '../CheckCode/CheckCode'

function Login(props) {
  const {
    open,
    onClose,
    setOpenLoginDialog,
    isCheckCode,
    setIsCheckCode,
    data = { phone: '', fullName: '', sms: '' },
    setData,
  } = props

  const [message, setMessage] = useState('')
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  return (
    <Dialog
      open={open}
      onClose={onClose}
      id="loginDialog"
      fullWidth
      BackdropProps={{
        style: { backgroundColor: 'rgba(0,0,0,0.6)' },
      }}
      PaperProps={{
        sx: {
          borderRadius: '20px',
          border: isMobile ? 'none' : '2px solid #129900',
          width: isMobile ? 'calc(100% - 32px)' : '400px',
          maxWidth: '420px',
          margin: '16px',
          overflow: 'hidden',
          boxShadow: '0 8px 40px rgba(0,0,0,0.18)',
        },
      }}
      sx={{
        zIndex: 10003,
        '& .MuiDialog-container': {
          alignItems: 'center',
        },
      }}
    >
      <Box sx={{ margin: isMobile ? '12px' : 4 }}>
        {isCheckCode ? (
          <CheckCode
            onClose={onClose}
            setOpenLoginDialog={setOpenLoginDialog}
            data={data}
            setData={setData}
            message={message}
          />
        ) : (
          <SignUp
            onClose={onClose}
            setIsCheckCode={setIsCheckCode}
            data={data}
            setData={setData}
            setMessage={setMessage}
          />
        )}
      </Box>
    </Dialog>
  )
}

export default Login