import Link from "next/link";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import CitySelector from "@/components/common/CitySelector";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark text-light d-flex flex-column justify-content-between">
      <Header />
      <div className="container text-center py-5 my-4">
        <h1 className="display-1 fw-bold text-white mb-2" style={{ color: "#C47BFF" }}>404</h1>
        <h2 className="h3 text-white mb-3 fw-semibold">Location / Service Not Found</h2>
        <p className="lead text-secondary mb-4 mx-auto" style={{ maxWidth: "620px", fontSize: "16px" }}>
          The city or service path you requested is not supported in our current dataset. Check city availability or choose from supported locations below:
        </p>

        <div className="mb-5">
          <CitySelector />
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="btn btn-outline-light px-4 py-2 rounded-pill fs-6"
          >
            ← Return to Homepage
          </Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}
