// App.jsx
import DataImage from "./data";
import { listTools, listProject } from "./data";
import ScrollToTop from "./components/ScrollToTop"; // ✅ perbaikan import

function App() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.QuoteImage}
              alt="Hero Image"
              className="w-10 rounded-md"
              loading="lazy"
            />
            <q>With great power comes great responsibility.🕷️</q>
          </div>
          <h1 className="text-4xl/tight font-bold mb-3">
            Hai, Saya Muhammad Bagaskara Daffa Aryanto
          </h1>
          <hr />
          <h2 className="text-2xl/tight font-semibold mb-4 mt-4">
            Junior UI-UX Design | Junior Frontend Developer
          </h2>
          <p className="text-base/loose mb-6 opacity-50 text-justify">
            Saya adalah seorang Junior UI/UX Design dan Junior Frontend
            Developer yang bersemangat dalam menciptakan pengalaman digital
            yang menarik dan fungsional. Dengan keahlian dalam desain antarmuka
            pengguna dan pengembangan frontend, saya berkomitmen untuk
            menghadirkan solusi kreatif yang memenuhi kebutuhan pengguna dan
            bisnis.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="#"
              className="bg-blue-700 p-4 rounded-2xl hover:bg-blue-600"
            >
              <i className="ri-download-fill ri-lg"></i> Download CV
            </a>
            <a
              href="#project"
              className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600"
            >
              <i className="ri-eye-fill"></i> Lihat Project
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-[500px] rounded-4xl md:ml-auto md:mr-auto animate__animated animate__fadeInUp animate__delay-4s"
          loading="lazy"
        />
      </div>

      {/* About Me Section */}
      <div className="about-me mt-32 py-10" id="about">
        <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg relative" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <p className="text-base/loose mb-10 text-justify">
            Hai, Saya Muhammad Bagaskara Daffa Aryanto, seorang Junior UI/UX
            Design dan Junior Frontend Developer yang bersemangat dalam
            menciptakan pengalaman digital yang menarik dan fungsional. Dengan
            keahlian dalam desain antarmuka pengguna dan pengembangan frontend,
            saya berkomitmen untuk menghadirkan solusi kreatif yang memenuhi
            kebutuhan pengguna dan bisnis.
          </p>
          <div className="flex items-center gap-10">
            <img
              src={DataImage.HeroImage}
              alt="Image"
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex gap-12">
              <div className="absolute bottom-7 right-7 flex flex-col text-center">
                <div className="text-4xl font-bold text-gray-100">
                  3<span className="text-blue-500">+</span>
                </div>
                <p className="mt-2 text-sm text-gray-400">Project Selesai</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4"data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Tools Yang Dipakai</h1>
          <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
            Beberapa tools yang saya pakai saat Web Dev atau UI/UX Design
          </p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                key={tool.id}
                className="flex items-center gap-2 p-3 border border-zinc-600 rounded-md hover:bg-zinc-800 group" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} data-aos-once="true"
              >
                <img
                  src={tool.gambar}
                  alt="Tools Image"
                  className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold">{tool.nama}</h4>
                  <p className="opacity-50">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End About Me Section */}

      {/* Project Section */}
      <div className="project mt-32 py-10" id="project">
        <h1 className="text-center text-4xl font-bold mb-2" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Project</h1>
        <p className="text-base/loose text-center opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          Beberapa Project Yang Telah Saya Buat.
        </p>

        <div className="project-box mt-14 grid grid-cols-2 gap-10 justify-items-center">
          {listProject.map((project) => (
            <div
              key={project.id}
              className={`
                p-4 bg-zinc-800 rounded-lg flex flex-col items-center 
                ${listProject.length === 1 ? "col-span-2 justify-self-center" : ""} 
              `}
             data-aos="fade-up" data-aos-duration="1000" data-aos-delay={project.dad} data-aos-once="true"
            >
              <img
                src={project.gambar}
                alt="Project Image"
                className="max-w-lg w-full rounded-xl shadow-md"
                loading="lazy"
              />

              <div className="max-w-lg w-full mt-6 text-justify">
                <h1 className="text-2xl font-bold my-2 text-center">
                  {project.nama}
                </h1>
                <p className="text-base/loose mb-4">{project.desk}</p>

                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tools.map((tool, index) => (
                    <p
                      key={index}
                      className="py-1 px-3 border border-zinc-500 bg-zinc-600 rounded-md font-semibold"
                    >
                      {tool}
                    </p>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a
                    href="https://www.figma.com/proto/cHFwBXk23OswSo0SywluUh/Tap-Shoes-App-Toko-Sepatu?node-id=1-6363&p=f&t=HEUV4STeFnMRNnab-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=366%3A2289"
                    className="block w-full bg-blue-700 p-3 rounded-lg border-zinc-600 hover:bg-blue-600"
                  >
                    Lihat Design
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* End Project Section */}

      {/* Contact Section */}
      <div className="contact mt-32 sm:p-10 p-0" id="contact">
        <h1 className="text-4xl mb-2 font-bold text-center" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Contact</h1>
        <p className="text-base/loose text-center mb-10 opacity-50" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300"data-aos-once="true">
          Mari Terhubung dengan Saya
        </p>
        <form
          action="https://formsubmit.co/daffabagas003@gmail.com"
          method="POST"
          className="bg-zinc-800 p-10 sm:w-fit w-full mx-auto rounded-md" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="500" data-aos-once="true"
          autoComplete="off"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                placeholder="Masukkan Nama..."
                className="border border-zinc-500 p-2 rounded-md"
                required
              />
            </div>
            <div className="flex flex-col gap-6">
              <label className="font-semibold">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan Email..."
                className="border border-zinc-500 p-2 rounded-md"
                required
              />
            </div>
            <div className="flex flex-col gap-6">
              <label htmlFor="pesan" className="font-semibold">
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                cols="45"
                rows="7"
                placeholder="Pesan..."
                className="border border-zinc-500 p-2 rounded-md"
                required
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className="w-full bg-blue-700 p-3 rounded-lg cursor-pointer border border-zinc-600 hover:bg-blue-600"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* End Contact Section */}

      {/* Tombol scroll ke atas */}
      <ScrollToTop />
    </>
  );
}

export default App;
