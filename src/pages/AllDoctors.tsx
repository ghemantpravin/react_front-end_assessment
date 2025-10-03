import { Link } from "react-router-dom";
// import { FaUserDoctor } from "react-icons/fa6";
import { doctors } from "../components/data/doctors";

function AllDoctors() {
  return (
    <div className="container">
      <div className="max-w-screen-xl mx-auto px-2 py-4">
    
    <div className="p-6 text-center">
      <h1 className="text-2xl mb-4 text-center font-bold">All Doctors </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <Link to={`/doctors/${doc.id}`} key={doc.id} className="block">
              <div className="bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 rounded-xl p-6 text-center">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="mx-auto w-32 h-32 object-cover rounded-full"
                />
                <p className="pt-4 text-xl md:text-2xl font-semibold text-gray-900 dark:text-white">
                  {doc.name}
                </p>
                <p className="mt-2 text-gray-600 dark:text-gray-300 text-lg">
                  {doc.education}
                </p>
                <span className="inline-block mt-4 px-4 py-1 bg-sky-500 text-white text-sm rounded-full">
                  {doc.specialty}
                </span>
              </div>
            </Link>
          ))}
        </div>
    </div>
    </div>
    </div>
  );
}

export default AllDoctors;
