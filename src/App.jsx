import DataImage from "./data";
import { listTools, listProject } from "./data";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      {/* Hero Section */}
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-8 grid-cols-1 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px]" id="home">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-gray-100 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.QuoteImage}
              alt="Quote Icon"
              className="w-10 rounded-md opacity-80"
              loading="lazy"
            />
            <q className="text-gray-700 italic">With great power comes great responsibility.🕷️</q>
          </div>
          <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-gray-900 leading-tight">
            Hai, Saya Muhammad Bagaskara Daffa Aryanto
          </h1>
          <hr className="my-5 border-gray-200" />
          <h2 className="text-2xl font-semibold mb-5 text-[#0057FF]">
            Junior UI-UX Design | Junior Frontend Developer
          </h2>
          <p className="text-lg leading-relaxed mb-8 text-gray-600 text-justify">
            Saya adalah seorang Junior UI/UX Design dan Junior Frontend
            Developer yang bersemangat dalam menciptakan pengalaman digital
            yang menarik dan fungsional. Dengan keahlian dalam desain antarmuka
            pengguna dan pengembangan frontend, saya berkomitmen untuk
            menghadirkan solusi kreatif yang memenuhi kebutuhan pengguna dan
            bisnis.
          </p>
          <div className="flex items-center sm:gap-4 gap-3">
            <a href="#" className="btn-primary">
              <i className="ri-download-fill ri-lg"></i> Download CV
            </a>
            <a href="#project" className="btn-secondary">
              <i className="ri-eye-fill"></i> Lihat Project
            </a>
          </div>
        </div>
        <div className="w-full max-w-[500px] md:ml-auto md:mr-auto animate__animated animate__fadeInUp animate__delay-4s">
          <img
            src={DataImage.HeroImage}
            alt="Hero Image"
            className="w-full rounded-4xl shadow-lg animate-sway"
            loading="lazy"
          />
        </div>
      </div>

      {/* About Me Section */}
      <div className="about-me mt-32 py-10 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px]" id="about">
        <div className="xl:w-3/4 lg:w-4/5 w-full mx-auto p-8 md:p-10 bg-white border border-gray-100 shadow-sm rounded-2xl relative" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <p className="text-lg leading-relaxed mb-10 text-justify text-gray-700">
            Hai, Saya Muhammad Bagaskara Daffa Aryanto, seorang Junior UI/UX
            Design dan Junior Frontend Developer yang bersemangat dalam
            menciptakan pengalaman digital yang menarik dan fungsional. Dengan
            keahlian dalam desain antarmuka pengguna dan pengembangan frontend,
            saya berkomitmen untuk menghadirkan solusi kreatif yang memenuhi
            kebutuhan pengguna dan bisnis.
          </p>
          <div className="flex items-center gap-6 md:gap-10">
            <img
              src={DataImage.HeroImage}
              alt="Profile"
              className="w-16 h-16 rounded-full object-cover"
            />
            <div className="flex gap-12">
              <div className="absolute bottom-8 right-8 flex flex-col text-center">
                <div className="text-4xl font-bold text-gray-900">
                  3<span className="text-[#0057FF]">+</span>
                </div>
                <p className="mt-2 text-sm text-gray-500 font-medium">Project Selesai</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="tools mt-32">
          <h1 className="text-4xl/snug font-bold mb-4 text-gray-900" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Tools Yang Dipakai</h1>
          <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-lg leading-relaxed text-gray-600" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
            Beberapa tools yang saya pakai saat Web Dev atau UI/UX Design
          </p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-5">
            {listTools.map((tool, index) => (
              <div
                key={tool.id}
                className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:shadow-md hover:-translate-y-1 hover:border-[#0057FF]/30 transition-all duration-300 group" data-aos="fade-up" data-aos-duration="1000" data-aos-delay={tool.dad} data-aos-once="true"
              >
                <img
                  src={tool.gambar}
                  alt={tool.nama}
                  className="w-14 h-14 object-contain bg-gray-50 rounded-lg p-2 group-hover:bg-[#0057FF]/10 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-300"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-bold text-gray-900 group-hover:text-[#0057FF] transition-colors duration-300">{tool.nama}</h4>
                  <p className="text-gray-500 text-sm mt-1">{tool.ket}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* End About Me Section */}

      {/* Project Section */}
      <div className="project mt-32 py-10 px-6 md:px-12 lg:px-24 mx-auto max-w-[1400px]" id="project">
        <h1 className="text-center text-4xl font-bold mb-4 text-gray-900" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">Project</h1>
        <p className="text-lg leading-relaxed text-center text-gray-600" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          Beberapa Project Yang Telah Saya Buat.
        </p>

        <div className="project-box mt-14 grid md:grid-cols-2 grid-cols-1 gap-10 justify-items-center">
          {listProject.map((project) => (
            <div
              key={project.id}
              className={`p-6 sm:p-8 bg-white border border-gray-100 shadow-sm rounded-3xl flex flex-col items-center hover:shadow-lg transition-shadow w-full
                ${listProject.length % 2 !== 0 && project.id === listProject[listProject.length - 1].id ? "md:col-span-2 md:w-3/4" : ""}
              `}
              data-aos="fade-up" data-aos-duration="1000" data-aos-delay={project.dad} data-aos-once="true"
            >
              <img
                src={project.gambar}
                alt={project.nama}
                className="w-full rounded-2xl shadow-sm object-cover"
                loading="lazy"
              />

              <div className="w-full mt-8 text-justify flex flex-col flex-grow">
                <h1 className="text-2xl sm:text-3xl font-bold my-2 text-center text-gray-900">
                  {project.nama}
                </h1>
                <p className="text-lg leading-relaxed mb-6 text-gray-600 flex-grow">{project.desk}</p>

                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {project.tools.map((tool, index) => (
                    <span key={index} className="tech-tag">
                      {tool}
                    </span>
                  ))}
                </div>
                
                <div className="mt-auto text-center">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full bg-[#0057FF] text-white p-4 rounded-xl font-semibold hover:bg-[#0046CC] transition-colors"
                  >
                    {project.linkLabel}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* End Project Section */}

      {/* Contact Section - Full width, dark background, flat bottom */}
      <div className="contact mt-32 bg-[#0B1120] rounded-t-[3rem] w-full pt-20 pb-16 px-6 md:px-12" id="contact">
        <div className="text-center mb-12 max-w-2xl mx-auto" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <p className="text-gray-400 text-sm mb-3 font-medium tracking-wide">You are thinking about collaborating to create a project?</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-2">Let's Get To Work!</h1>
        </div>
        
        <form
          action="https://formsubmit.co/daffabagas003@gmail.com"
          method="POST"
          className="w-full max-w-2xl mx-auto" 
          data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true"
          autoComplete="off"
        >
          <div className="flex flex-col gap-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="font-medium text-gray-300 text-sm">Nama Lengkap</label>
                <input
                  type="text"
                  name="nama"
                  placeholder="Masukkan Nama..."
                  className="bg-[#111827] border border-gray-700 text-white p-4 rounded-xl focus:border-[#0057FF] focus:outline-none transition-colors"
                  required
                />
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-medium text-gray-300 text-sm">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Masukkan Email..."
                  className="bg-[#111827] border border-gray-700 text-white p-4 rounded-xl focus:border-[#0057FF] focus:outline-none transition-colors"
                  required
                />
              </div>
            </div>
            
            <div className="flex flex-col gap-2">
              <label htmlFor="pesan" className="font-medium text-gray-300 text-sm">
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                rows="6"
                placeholder="Pesan..."
                className="bg-[#111827] border border-gray-700 text-white p-4 rounded-xl focus:border-[#0057FF] focus:outline-none transition-colors resize-none"
                required
              ></textarea>
            </div>
            
            <div className="text-center mt-6">
              <button
                type="submit"
                className="bg-[#0057FF] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#0046CC] transition-colors"
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* End Contact Section */}

      <ScrollToTop />
    </>
  );
}

export default App;
