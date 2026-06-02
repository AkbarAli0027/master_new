// import Promotion2025 from '../components/Promotion2025/Promotion2025'
// import SEO from '../components/seo'

// function promotion2025() {
//   return (
//     <>
//       <SEO title={'2025'} />
//       <Promotion2025 />
//     </>
//   )
// }

// export default promotion2025



import React from 'react'
import DOMPurify from 'dompurify'
import { Box, Container } from '@mui/material'
// Agar boshqa importlar bo'lsa (masalan styles yoki rasmlar), ular o'z joyida qolsin

export default function Promotion2025({ descriptionHtml }) {
  
  // SERVER VAQTIDA (BUILD PAYTIDA) QULAB TUSHMASLIGI UCHUN FUNKSIYA
  const getSanitizedHTML = (htmlContent) => {
    // Agar kod serverda (Next.js build jarayonida) ishlayotgan bo'lsa, tozalashni o'tkazib yuboramiz
    if (typeof window === 'undefined') {
      return htmlContent || ''; 
    }
    // Faqat brauzerga kelgandagina xavfsiz tozalaydi
    return DOMPurify.sanitize(htmlContent || '');
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ mt: 4, mb: 4 }}>
        {/* dangerouslySetInnerHTML ishlatilgan joyni mana shunday xavfsiz qiling */}
        <div 
          dangerouslySetInnerHTML={{ 
            __html: getSanitizedHTML(descriptionHtml) 
          }} 
        />
      </Box>
    </Container>
  )
}