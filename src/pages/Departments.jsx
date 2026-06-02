import Header from "../components/Header";

export default function Departments() {

  const roles = [

    {
      title: "Frontend Developer",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
      description:
        "Develop responsive and modern user interfaces using React, Tailwind CSS, and Vite."
    },

    {
      title: "Backend Developer",
      image:
        "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
      description:
        "Build scalable REST APIs, authentication systems, and database management solutions."
    },

    {
      title: "Full Stack Developer",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      description:
        "Handle complete frontend and backend development for enterprise applications."
    },

    {
      title: "React Native Developer",
      image:
        "https://cdn.corenexis.com/files/c/4217239720.jpg",
      description:
        "Create Android and iOS applications using React Native with modern mobile UI."
    },

    {
      title: "UI/UX Designer",
      image:
        "https://images.unsplash.com/photo-1559028012-481c04fa702d",
      description:
        "Design user-friendly interfaces, prototypes, and interactive digital experiences."
    },

    {
      title: "IoT Developer",
      image:
        "https://images.unsplash.com/photo-1518770660439-4636190af475",
      description:
        "Develop smart automation systems, GPS tracking, and industrial IoT solutions."
    },

    {
      title: "AI/ML Engineer",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      description:
        "Build Artificial Intelligence and Machine Learning models for automation."
    },

    {
      title: "Cloud Engineer",
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
      description:
        "Deploy scalable applications using AWS, Docker, Kubernetes, and DevOps pipelines."
    }

  ];

  return (

    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-blue-50 overflow-hidden">

      <Header />

      {/* HERO SECTION */}

      <div className="
      text-center
      py-16
      bg-gradient-to-r
      from-blue-900
      to-indigo-900
      text-white
      ">

        <h1 className="
        text-5xl
        md:text-7xl
        font-extrabold
        mb-6
        ">
          Developer & IoT Departments
        </h1>

        <p className="
        text-xl
        text-gray-300
        max-w-4xl
        mx-auto
        leading-9
        ">
          Explore our technology teams specialized in
          Web Development, IoT Automation, AI, Cloud Infrastructure,
          and Mobile Application Development.
        </p>

      </div>

      {/* SLIDE VIEW CARD SECTION */}

      <div className="py-16 px-6">

        <div className="
        flex
        gap-8
        overflow-x-auto
        snap-x
        snap-mandatory
        pb-10
        scroll-smooth
        ">

          {roles.map((role, index) => (

            <div
              key={index}

              className="
              min-w-[350px]
              max-w-[350px]
              bg-white
              rounded-3xl
              shadow-2xl
              overflow-hidden
              snap-center
              hover:shadow-blue-300
              hover:-translate-y-2
              transition-all
              duration-500
              "
            >

              {/* IMAGE */}

              <div className="overflow-hidden">

                <img
                  src={role.image}
                  alt={role.title}
                  className="
                  w-full
                  h-[250px]
                  object-cover
                  hover:scale-110
                  transition
                  duration-700
                  "
                />

              </div>

              {/* CONTENT */}

              <div className="p-8">

                <h2 className="
                text-3xl
                font-bold
                text-blue-700
                mb-4
                ">
                  {role.title}
                </h2>

                <p className="
                text-gray-600
                leading-8
                text-lg
                ">
                  {role.description}
                </p>

                <button
                  className="
                  mt-6
                  bg-blue-700
                  text-white
                  px-6
                  py-3
                  rounded-xl
                  hover:bg-blue-800
                  transition
                  "
                >
                  Explore More
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}