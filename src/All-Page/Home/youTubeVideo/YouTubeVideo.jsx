import { Card, CardContent } from "@/components/ui/card"; // adjust path if needed
import { motion } from "framer-motion";

export default function YouTubeVideo() {
  const videos = [
    "https://www.youtube.com/embed/W0zSjN66fyk?si=KHDJRe7VmGYiZQXA",
    "https://www.youtube.com/embed/pBaS7GzwUL8?si=fM5EvIXd3p_cvDBs",
    "https://www.youtube.com/embed/4lvefPhGrKA?si=NO14Tgm-EMo-O_TV",
    "https://www.youtube.com/embed/cI1gLHvJstc?si=28Z6rABRaf9K8iyP",
    "https://www.youtube.com/embed/GPbrtj34gqU?si=NJTy0IQn8CbuHaNF",
    "https://www.youtube.com/embed/xfv-bRgm5Mk?si=EU5tFJGNCHBBtrG8",
    "https://www.youtube.com/embed/vG9H2aZbcFU?si=IbM8Jc-pbN1fKFl4",
    "https://www.youtube.com/embed/H721xFnWL_A?si=t5CaxHcrgnw3q0HC",
    "https://www.youtube.com/embed/d4Rh-LBXuS0?si=1Fl2VRGsKwGt1zlQ",
    "https://www.youtube.com/embed/qDGsixEyhJg?si=dVmIf3bGgeP4aMJb",
    "https://www.youtube.com/embed/g3RNrLZSLqw?si=BzZ-VRx0Fy4zE0Me",
    "https://www.youtube.com/embed/cOZdMIQqUpw?si=_xnoZMPsiH3Pv0kC",
    "https://www.youtube.com/embed/DAwI7HwW9Fs?si=8LVhWBxZRpdiLNmu",
    "https://www.youtube.com/embed/cI1gLHvJstc?si=jO4J2_-TLtgv3-l8",
    "https://www.youtube.com/embed/LsTiPkjBqlM?si=fXpqh8t9R2tT5g-U",
    "https://www.youtube.com/embed/owBKKcSorcI?si=jnz_Od92Er3Onc2u",
    "https://www.youtube.com/embed/zSsBRTcHqrE?si=k-kge0s6GgptgB3-",
    "https://www.youtube.com/embed/gzQVdftql9Q?si=h-TB8pC78dMTSalj",
  ];
  return (
    <section className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
          Videos
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((url, index) => (
            <Card
              key={index}
              className="overflow-hidden border border-gray-200 dark:border-gray-700 shadow-md hover:shadow-lg transition"
            >
              <CardContent className="p-0">
                <div className="aspect-video w-full">
                  <iframe
                    src={url}
                    title={`YouTube video ${index + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full rounded-lg"
                  ></iframe>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
