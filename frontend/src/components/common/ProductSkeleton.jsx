import { Skeleton } from '@mui/material'

function ProductSkeleton() {
  return (
    <div className="rounded-[28px] border border-white/10 bg-white/70 p-3 shadow-sm dark:bg-white/5">
      <Skeleton variant="rounded" height={220} />
      <Skeleton sx={{ mt: 2 }} width="35%" />
      <Skeleton width="82%" />
      <Skeleton width="58%" />
      <Skeleton sx={{ mt: 2 }} width="42%" />
    </div>
  )
}

export default ProductSkeleton
