import Link from "next/link";
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-dark text-light d-flex flex-column justify-content-between">
      <Header />
      <div className="container text-center py-5 my-5">
        <h1 className="display-1 fw-bold text-white mb-3">404</h1>
        <h2 className="h3 text-white-50 mb-4">Content Not Found</h2>
        <p className="lead text-secondary mb-5 max-w-lg mx-auto" style={{ maxWidth: "600px" }}>
          The requested service, industry, or location page could not be found in our configuration dataset.
        </p>
        <Link href="/" className="btn btn-primary px-4 py-2 rounded-pill" style={{ backgroundColor: "#8B5CF6", borderColor: "#8B5CF6" }}>
          Return to Home
        </Link>
      </div>
      <Footer />
    </main>
  );
}
