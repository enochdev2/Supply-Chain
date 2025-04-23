import supplyImg1 from "../assets/farm.png";
import supplyImg2 from "../assets/dis.png";
import supplyImg3 from "../assets/consumer.png";
import banner from "../assets/supplychain.png";
import bg from "../assets/bg.png";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="bg-[url('/bg5.png')] bg-cover bg-center p-4 rounded-lg text-white">
      {/* Hero Section */}
      <section className="px-8 py-20 text-center bg-black/60 backdrop-blur-sm rounded-xl">
        <h1 className="text-4xl md:text-6xl font-extrabold bg-gradient-to-tr from-blue-950 via-blue-500 to-blue-900 bg-clip-text text-transparent mb-4">
          Blockchain-Powered Supply Chain
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
          From farm to fork, we ensure every stakeholder in the supply chain is
          connected, trusted, and transparent.
        </p>
        <button className="mt-8 px-6 py-3 bg-gradient-to-tr from-blue-950 to-blue-500 via-blue-900 hover:bg-blue-600 text-white font-bold text-lg rounded-xl shadow-lg transition-all">
          <Link to="/dashboard">Explore the Dashboard</Link>
        </button>
      </section>

      {/* Farmer Section */}
      <section className="px-8 py-16 min-h-[80vh] flex flex-col md:flex-row items-center gap-10">
        <div className="w-full md:w-[45%] flex-shrink-0">
          <img
            src={supplyImg1}
            alt="Farmer"
            className="w-full h-auto max-h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>
        <div className="w-full md:w-[55%]">
          <h2 className="text-3xl font-bold bg-gradient-to-tr from-blue-950 via-blue-500 to-blue-900 bg-clip-text text-transparent mb-4">
            From Farm to Market
          </h2>
          <p className="text-lg text-gray-300">
            Our blockchain tracks every product batch from the soil to the
            shelf. Farmers can register, tokenize, and verify their produce with
            immutable on-chain records. This builds credibility and opens access
            to premium markets. By reducing intermediaries, farmers gain more
            profit and control over their harvest journey. It's not just farming
            — it's digital empowerment.
          </p>
        </div>
      </section>

      {/* Banner Image Section */}
      <section className="w-full max-w-screen-lg mx-auto h-[180px] md:h-[240px] overflow-hidden rounded-xl mb-6">
        <img
          src={banner}
          alt="Supply Chain Banner"
          className="w-full h-full object-cover object-center rounded-xl"
        />
      </section>

      {/* Distributor Section */}
      <section className="px-8 py-16 min-h-[80vh] flex flex-col md:flex-row-reverse items-center gap-10">
        <div className="w-full md:w-[45%] flex-shrink-0">
          <img
            src={supplyImg2}
            alt="Distributor"
            className="w-full h-auto max-h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>
        <div className="w-full md:w-[55%]">
          <h2 className="text-3xl font-bold bg-gradient-to-tr from-blue-950 via-blue-500 to-blue-900 bg-clip-text text-transparent mb-4">
            Efficient Distribution
          </h2>
          <p className="text-lg text-gray-300">
            Distributors benefit from streamlined logistics powered by smart
            contracts. Every movement—loading, transit, delivery—is time-stamped
            and verified on-chain. This transparency reduces disputes and
            improves route optimization. Whether handling perishables or bulk
            goods, distributors can track status, prevent counterfeiting, and
            build trust with retailers.
          </p>
        </div>
      </section>

      {/* Consumer Section */}
      <section className="px-8 py-16 min-h-[80vh] flex flex-col md:flex-row items-center gap-10">
        <div className="w-full md:w-[45%] flex-shrink-0">
          <img
            src={supplyImg3}
            alt="Consumer"
            className="w-full h-auto max-h-[400px] object-cover rounded-xl shadow-lg"
          />
        </div>
        <div className="w-full md:w-[55%]">
          <h2 className="text-3xl font-bold bg-gradient-to-tr from-blue-950 via-blue-500 to-blue-900 bg-clip-text text-transparent mb-4">
            Consumer Confidence
          </h2>
          <p className="text-lg text-gray-300">
            Today’s consumers demand transparency. With a simple QR scan, they
            access product histories: where it was grown, who handled it, and
            its certifications. The data is stored on an immutable blockchain,
            giving consumers peace of mind about safety and sustainability.
            Trust is no longer a claim—it’s proof in your pocket.
          </p>
        </div>
      </section>

      {/* Blockchain Transparency Section */}
      <section className="px-8 py-16 bg-black/30 backdrop-blur-sm rounded-xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold bg-gradient-to-tr from-blue-950 via-blue-500 to-blue-900 bg-clip-text text-transparent mb-4">
            Why Blockchain for Supply Chain?
          </h2>
          <p className="text-lg text-gray-300 mb-6">
            Blockchain offers permanent, auditable records, eliminating
            middlemen and manual records. Ensure:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left text-gray-300 text-base md:text-lg font-medium">
            <li>✅ End-to-end product traceability</li>
            <li>✅ Fraud reduction & authenticity</li>
            <li>✅ Data transparency and trust</li>
            <li>✅ Decentralized record-keeping</li>
          </ul>
        </div>
      </section>

      {/* School of DApps Promo */}
      <section className="px-8 py-20 text-center bg-black/50 backdrop-blur-sm rounded-xl">
        <h2 className="text-4xl font-bold bg-gradient-to-tr from-purple-950 via-pink-500 to-blue-900 bg-clip-text text-transparent mb-4">
          <span className="bg-gradient-to-tr from-blue-950 via-purple-500 to-blue-900 bg-clip-text text-transparent pr-5">
          🎓 
          </span>
          School of DApps
        </h2>
        <p className=" text-base md:text-xl text-gray-100 max-w-3xl mx-auto mb-6">
          Want to learn how this was built? Join{" "}
          <strong>School of DApps</strong> – your trusted platform to master
          blockchain development. Learn how to build dApps, smart contracts, and
          full Web3 ecosystems.
        </p>
        <a
          href="https://www.youtube.com/@school_of_dapp"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 bg-gradient-to-r from-pink-950 via-purple-500 to-purple-900  hover:bg-blue-700 font-bold text-white rounded-xl shadow-lg transition-all"
        >
          Subscribe on YouTube
        </a>
      </section>
    </main>
  );
};

export default Home;
