import { FaSquareCheck } from "react-icons/fa6";
import { FaHourglassStart } from "react-icons/fa";
import { MdScience } from "react-icons/md";
import { FaPersonCirclePlus } from "react-icons/fa6";
import { FaHeartCircleCheck } from "react-icons/fa6";

import { MdEmergency } from "react-icons/md";
import { TbDental } from "react-icons/tb";
import { TbCheckupList } from "react-icons/tb";


function Home() {
  return (
    <div className="mainHome">
      <div className="max-w-screen-xl mx-auto px-2 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center py-16">
  {/* Left Content */}
  <div className="text-center lg:text-left">
    <h1 className="text-4xl md:text-5xl font-bold leading-tight">
      Experience World-Class Healthcare  From Certified Doctors
    </h1>
    {/* <p className="mt-4 text-lg md:text-xl text-gray-900 dark:text-white">
      
    </p> */}
    <p className="mt-4 text-lg md:text-xl leading-tight">
      Our experienced team offers personalized treatment with a focus on
      patient comfort and long-term wellness.
    </p>


    {/* CTA */}
    <div className="mt-6">
      <a
        href="tel:+919876543210"
        className="inline-block px-6 py-3 bg-sky-600 text-white font-medium rounded-lg shadow hover:bg-sky-700 transition duration-300"
      >
         Call Us: +91 8888888888
      </a>
    </div>

    {/* Features */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
      <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-gray-50 shadow-sm">
        <FaSquareCheck className="text-sky-600"/> <span className="dark:text-black">Gentle Care</span>
      </div>
      <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-gray-50 shadow-sm">
        <FaSquareCheck className="text-sky-600" /> <span className="dark:text-black"> Modern Clinic </span>
      </div>
      <div className="flex items-center justify-center gap-2 p-3 rounded-lg bg-gray-50 shadow-sm">
        <FaSquareCheck className="text-sky-600" /> <span className="dark:text-black"> Lasting Results</span>
      </div>
    </div>
  </div>

  {/* Right Image */}
  <div className="flex justify-center">
    <img
      src="overview.png"
      alt="Healthcare Overview"
      className="w-full max-w-lg"
    />
  </div>
</div>



     {/* Features Section */}
        <div className="afterHome pt-20 pb-20">
          <h3 className="text-3xl font-semibold text-center">
            Better oral health means better overall wellbeing
          </h3>
          <p className="text-center pt-5 w-[80%] mx-auto">
            We care about more than just teeth. Our approach supports your total
            health through reliable treatments, long-term prevention, and a
            calm, comfortable experience every time.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4 py-8">
            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <FaHourglassStart className="text-3xl mx-auto text-sky-600" />
              <h3 className="text-xl font-semibold mb-2 pt-3 dark:text-black">
                30+ Years Experience
              </h3>
              <p className="text-gray-600">
                Decades of trusted experience delivering consistent dental care.
              </p>
            </div>

            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <MdScience className="text-3xl mx-auto text-sky-600" />
              <h3 className="text-xl font-semibold mb-2 pt-3 dark:text-black">
                Science-based Care
              </h3>
              <p className="text-gray-600">
                Treatments guided by research and proven clinical methods.
              </p>
            </div>

            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <FaPersonCirclePlus className="text-3xl mx-auto text-sky-600" />
              <h3 className="text-xl font-semibold mb-2 pt-3 dark:text-black">
                Top-rated Doctors
              </h3>
              <p className="text-gray-600">
                Highly rated professionals focused on your comfort and health.
              </p>
            </div>

            <div className="bg-white shadow-md p-6 rounded-lg text-center">
              <FaHeartCircleCheck className="text-3xl mx-auto text-sky-600" />
              <h3 className="text-xl font-semibold mb-2 pt-3 dark:text-black">
                Minimally Invasive
              </h3>
              <p className="text-gray-600">
                Modern techniques and equipment for less pain and faster recovery.
              </p>
            </div>
          </div>
        </div>

        {/* Services Section */}
        <section className="py-16 bg-gray-50 p-5 ">
          <h2 className="text-3xl font-semibold text-center dark:text-black">Our Services</h2>
          <p className="text-center text-gray-600 mt-2">
            We provide a wide range of healthcare services for patients of all ages.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              {/* <img src="service1.png" alt="Service 1" className="w-20 mx-auto" /> */}
              <TbCheckupList className="text-3xl mx-auto text-sky-600"/>
              <h3 className="text-xl font-semibold mt-4 dark:text-black">General Checkup</h3>
              <p className="text-gray-600">Comprehensive health checkups for early detection and prevention.</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <TbDental className="text-3xl mx-auto text-sky-600"/>
              <h3 className="text-xl font-semibold mt-4 dark:text-black">Dental Care</h3>
              <p className="text-gray-600">Advanced dental treatments with a focus on long-term oral health.</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <MdEmergency className="text-3xl mx-auto text-sky-600"/>
              <h3 className="text-xl font-semibold mt-4 dark:text-black">Emergency Services</h3>
              <p className="text-gray-600">24/7 emergency care available for critical health needs.</p>
            </div>
          </div>
        </section>

        {/* Doctors Section */}
        <section className="py-16">
          <h2 className="text-3xl font-semibold text-center">Meet Our Doctors</h2>
          <p className="text-center text-gray-600 mt-2 dark:text-white">Highly skilled professionals dedicated to patient care.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <img src="doctor1.png" alt="Doctor 1" className="w-32 h-32 rounded-full mx-auto" />
              <h3 className="text-xl font-semibold mt-4 dark:text-black">Dr. Ramesh Kumar</h3>
              <p className="text-gray-600">Cardiologist</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <img src="doctor2.png" alt="Doctor 2" className="w-32 h-32 rounded-full mx-auto" />
              <h3 className="text-xl font-semibold mt-4 dark:text-black">Dr. Anita Sharma</h3>
              <p className="text-gray-600">Dentist</p>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6 text-center">
              <img src="doctor3.png" alt="Doctor 3" className="w-32 h-32 rounded-full mx-auto" />
              <h3 className="text-xl font-semibold mt-4 dark:text-black">Dr. Suresh Patel</h3>
              <p className="text-gray-600">Neurologist</p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-16 bg-gray-50 p-5">
          <h2 className="text-3xl font-semibold text-center dark:text-black">What Our Patients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            <div className="bg-white shadow-md rounded-lg p-6">
              <p className="text-gray-600 italic">
                "The doctors were extremely caring and professional. I felt safe throughout my treatment."
              </p>
              <h4 className="mt-4 font-semibold dark:text-black">– Priya S.</h4>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <p className="text-gray-600 italic">
                "State-of-the-art facilities with a very friendly staff. Highly recommend!"
              </p>
              <h4 className="mt-4 font-semibold dark:text-black">– Rajesh K.</h4>
            </div>
            <div className="bg-white shadow-md rounded-lg p-6">
              <p className="text-gray-600 italic">
                "Quick service in an emergency situation. I am grateful to the entire team."
              </p>
              <h4 className="mt-4 font-semibold dark:text-black">– Neha P.</h4>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
export default Home;
