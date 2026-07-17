import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PancakeProvider } from './context/PancakeContext'
import { AppLayout } from './components/Layout/AppLayout'
import { Landing } from './components/Landing/Landing'
import { PancakeBuilder } from './components/PancakeBuilder/PancakeBuilder'
import { Review } from './components/Review/Review'

export default function App() {
  return (
    <PancakeProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Landing />} />
            <Route path="builder" element={<PancakeBuilder />} />
            <Route path="review" element={<Review />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </PancakeProvider>
  )
}
