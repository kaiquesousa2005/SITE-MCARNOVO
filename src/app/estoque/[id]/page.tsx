import Header from "@/components/Header"
import Footer from "@/components/Footer"
import VehicleDetail from "@/components/vehicle/vehicle-detail"

export default async function VehiclePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <VehicleDetail id={id} />
      </main>
      <Footer />
    </>
  )
}
