// import React, { useState } from 'react'
// import { Box, Container, Typography } from '@mui/material'
// import cls from './BranchMain.module.scss'
// import SimpleButton from '../SimpleButton/SimpleButton'
// import BranchItems from '../BranchItems/BranchItems.jsx'
// import BranchesMap from '../BranchesMap/BranchesMap'
// import { btnText, menu } from '../../mock/menu'
// import { useRouter } from 'next/router'

// export default function BranchMain({ branches }) {
//   const [mapState, setMapState] = useState(0)
//   const { locale } = useRouter()


//   const handleMap = () => {
//     setMapState(1)
//   }
//   const handleBraches = () => {
//     setMapState(0)
//   }
//   return (
//     <>
//       <Box className={cls.wrapper}>
//         <Container maxWidth='xl'>
//           <Box
//             display='flex'
//             justifyContent='space-between'
//             alignItems='center'
//           >
//             <Typography variant={`h1`} color={`black`} className={cls.title}>
//               {menu[locale].branches}
//             </Typography>
//             <Box className={cls.btnWrapper}>
//               <SimpleButton
//                 text={btnText[locale].list}
//                 active={mapState === 0}
//                 onClick={handleBraches}
//               />
//               <SimpleButton
//                 text={btnText[locale].map}
//                 active={mapState === 1}
//                 onClick={handleMap}
//               />
//             </Box>
//           </Box>
//           {mapState === 1 ? (
//             <BranchesMap branches={branches} />
//           ) : (
//             <BranchItems branches={branches} />
//           )}
//         </Container>
//       </Box>
//     </>
//   )
// }




import React, { useState, useMemo } from 'react'
import { Box, Container, Typography, InputAdornment, TextField } from '@mui/material'
import cls from './BranchMain.module.scss'
import SimpleButton from '../SimpleButton/SimpleButton'
import BranchItems from '../BranchItems/BranchItems.jsx'
import BranchesMap from '../BranchesMap/BranchesMap'
import { btnText, menu } from '../../mock/menu'
import { useRouter } from 'next/router'

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
  </svg>
)

export default function BranchMain({ branches }) {
  const [mapState, setMapState] = useState(0)
  const [query, setQuery] = useState('')
  const { locale } = useRouter()

  const filteredBranches = useMemo(() => {
    if (!branches?.data) return { data: [] }

    const q = query.toLowerCase().trim()
    if (!q) return branches

    const result = branches.data.filter((el) => {
      const title =
        el?.details?.find((item) => item?.language === locale)?.title ||
        el?.details?.[0]?.title ||
        ''
      return (
        title.toLowerCase().includes(q) ||
        (el.address || '').toLowerCase().includes(q)
      )
    })

    return { ...branches, data: result }
  }, [branches, query, locale])

  return (
    <Box className={cls.wrapper}>
      <Container maxWidth="xl">

        {/* ── Header ── */}
        <Box display="flex" justifyContent="space-between" alignItems="center" className={cls.header}>
          <Typography variant="h1" color="black" className={cls.title}>
            {menu[locale]?.branches}
          </Typography>
          <Box className={cls.btnWrapper}>
            <SimpleButton
              text={btnText[locale]?.list}
              active={mapState === 0}
              onClick={() => setMapState(0)}
            />
            <SimpleButton
              text={btnText[locale]?.map}
              active={mapState === 1}
              onClick={() => setMapState(1)}
            />
          </Box>
        </Box>

        {/* ── Search (only in list mode) ── */}
        {mapState === 0 && (
          <Box className={cls.searchBox}>
            <TextField
              fullWidth
              variant="outlined"
              size="small"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                locale === 'ru'
                  ? 'Поиск по названию или адресу...'
                  : locale === 'en'
                  ? 'Search by name or address...'
                  : 'Filial yoki manzil qidirish...'
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
                classes: { root: cls.searchInput },
              }}
            />
          </Box>
        )}

        {/* ── Content ── */}
        {mapState === 1 ? (
          <BranchesMap branches={branches} />
        ) : (
          <BranchItems branches={filteredBranches} />
        )}
      </Container>
    </Box>
  )
}