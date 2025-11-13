import { Card, CardContent } from "@/components/ui/card"; // adjust path if needed

export default function Welcome() {
  return (
    <section className="max-w-7xl mx-auto">
      <div>
        <div className=" ">
          <div className="p-15 ">
            <h1 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-white">
              Welcome to University of South Asia
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-gray-700 dark:text-gray-300">
              University of South Asia is the University for Generation
              Bangladesh who aspires for an inclusive Bangladesh. It’s the only
              private university that connects all the dots and lets your
              network that you build here take care of your career.
            </p>

            <p className="text-base md:text-lg leading-relaxed mt-4 text-gray-700 dark:text-gray-300">
              For its outstanding central location in Amin Bazar, Savar, Dhaka,
              the University attracts students and staff from various
              backgrounds through its reputation and commitment to innovation
              and excellence in all activities. The campus offers an idyllic
              environment for an academic institution.
            </p>
          </div>
          {/* <button className="items-center justify-center">fdf</button> */}
        </div>
      </div>
    </section>
  );
}
