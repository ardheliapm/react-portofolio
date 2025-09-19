import DataImage, { listTools } from "./data";

function App() {
  return (
    <>
      <div className="hero grid md:grid-cols-2 items-center pt-10  xl:gap-0 gap-6 grid-cols-1 py-20 px-6"> {/* wrapper untuk kasih jarak */}
        <div>
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" />
            <q>Kode yang indah, lahir dari ketekunan.😊</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">Hi, Saya Whildan Akbar!</h1>
          <p className="text-base/loose mb-6 opacity-50">Saya adalah engineer elektro dengan pengalaman lebih dari 5 tahun, ahli dalam sistem kelistrikan, otomasi, dan instrumentasi. Berpengalaman dalam perancangan rangkaian, PCB, mikrokontroler, troubleshooting, serta penerapan teknologi untuk meningkatkan performa sistem. Memadukan kemampuan teknis dan analisis, saya siap menghadapi tantangan proyek elektro secara inovatif.</p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a href="#" className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600">Download CV <i className="ri-download-line mask-radial-to-gray-50 ri-lg"></i></a>
            <a href="#" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600">Lihat Proyek <i className="ri-arrow-down-line ri-lg"></i></a>
          </div>
        </div>
        <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] md:ml-auto" />
      </div>

      {/* tentang */}
      <div className="tentang mt-32 py-10">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg">
        <img src={DataImage.HeroImage}  alt="Image" className="w-12 rounded-md mb-10 sm:hidden" />
          <p className="text-base/loose m-10">
            Hi, saya Whildan Akbar, seorang Project Engineer dengan latar belakang Teknik Elektro. Berpengalaman dalam merancang dan mengelola proyek teknis, saya berfokus menghadirkan solusi yang efisien, inovatif, dan memberikan nilai nyata bagi perusahaan maupun pengguna.
          </p>
          <div className="flex items-center justify-between">
            <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block hidden"/>
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  45<span className="text-violet-500">+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4<span className="text-violet-500" >+</span>
                </h1>
                <p>Tahun Pengalaman</p>
              </div>
            </div>
          </div>
          
        </div>
        <div className="tools mt-32 py-10 px-10">
        <h1 className="text-4xl/snug font-bold mb-4">
          Tools yang dipakai
        </h1>
        <p className="w-2/5 text-base/loose opacity-50">
          Berikut ini beberapa tools yang biasa saya pakai untuk project 
        </p>
        <div className="tools-box mt-14 grid grid-cols-4 gap-4">
          {listTools.map((tool) => (
          <div className= "flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" key={tool.id}>
        <img src={tool.gambar} alt="Tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" />
          <div>
            <h4>{tool.nama}</h4>
            <p>{tool.ket}</p>
          </div>
          </div>
          ))}
        </div>
        </div>
      </div>
      {/*tentang*/}
    </>
  )
}

export default App
