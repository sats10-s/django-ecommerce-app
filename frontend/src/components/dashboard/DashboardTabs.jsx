import { Tab, Tabs } from '@mui/material'

function DashboardTabs({ value, onChange }) {
  return (
    <div className="rounded-[28px] border border-slate-200/80 bg-white/80 p-3 shadow-[0_18px_50px_rgba(148,163,184,0.14)] dark:border-white/8 dark:bg-white/6">
      <Tabs value={value} onChange={(_, nextValue) => onChange(nextValue)} variant="scrollable">
        <Tab label="Orders" value="orders" />
        <Tab label="Profile" value="profile" />
        <Tab label="Wishlist" value="wishlist" />
      </Tabs>
    </div>
  )
}

export default DashboardTabs
