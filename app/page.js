import Image from "next/image";
import Header from "@/components/Header";
import MotionLayer from "@/components/MotionLayer";
import Destinations from "@/components/Destinations";
import TrainingExplorer from "@/components/TrainingExplorer";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";

const teachers = [
  { name: "Kimberley Utama", image: "/images/kimberley.webp" },
  { name: "Alonya Skvortsova", image: "/images/alonya.webp" },
  { name: "Akshay Bhat", image: "/images/akshay.webp" },
  { name: "Vijeth Kumar", image: "/images/vijeth.webp" },
];

export default function Home() {
  return (
    <>
      <Header />
      <MotionLayer />
      <main className="page">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-media" data-hero-media>
            <Image
              src="/images/hero.webp"
              alt="East+West Yoga students practising together in a light-filled shala"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-shade" />
          <div className="hero-content shell" data-hero-content>
            <h1 id="hero-title">
              <span className="hero-line"><span>The sacred</span></span>
              <span className="hero-line"><span>heart of yoga.</span></span>
            </h1>
            <div className="hero-lower">
              <p>
                Life-changing, all-inclusive teacher trainings with master-level
                instructors from India and the West.
              </p>
              <div className="button-row">
                <a className="button button-gold" href="#apply">Apply for training</a>
                <a className="button button-ghost" href="#trainings">Explore trainings</a>
              </div>
            </div>
          </div>
          <div className="hero-facts shell">
            <span>Yoga Alliance accredited</span>
            <span>Bali, Costa Rica & Thailand</span>
          </div>
        </section>

        <section className="intro section-fit" id="about" aria-labelledby="about-title">
          <div className="shell intro-grid">
            <div className="intro-collage" data-unmask>
              <div className="intro-image-main">
                <Image src="/images/bali.webp" alt="East+West Yoga shala among Ubud's rice fields" fill sizes="(max-width: 800px) 90vw, 46vw" />
              </div>
              <div className="intro-image-detail">
                <Image src="/images/training-200.webp" alt="Teacher guiding a student during training" fill sizes="240px" />
              </div>
            </div>
            <div className="intro-copy" data-reveal>
              <h2 id="about-title">Ancient wisdom.<br />A world of possibility.</h2>
              <p className="lead">
                Highly curated, immersive yoga teacher trainings for every level—from
                deepening a personal practice to becoming a certified instructor.
              </p>
              <p>
                Study traditional teachings with master-level instructors from India
                and the West, in extraordinary settings chosen for transformation.
              </p>
              <a className="text-link" href="#teachers">Meet your teachers <span aria-hidden="true">↗</span></a>
            </div>
            <div className="accreditation">
              <Image src="/images/yoga-alliance.webp" alt="Yoga Alliance registered school" width="150" height="109" />
              <p>Internationally recognised certification, rooted in integrity.</p>
            </div>
          </div>
        </section>

        <Destinations />

        <section className="trainings section-fit" id="trainings" aria-labelledby="trainings-title">
          <div className="shell">
            <div className="section-heading split-heading" data-reveal>
              <h2 id="trainings-title">Find your path.</h2>
              <p>Two internationally recognised programmes. One profound next chapter.</p>
            </div>
            <TrainingExplorer />
          </div>
        </section>

        <section className="integrity section-fit" aria-labelledby="integrity-title">
          <div className="integrity-photo" data-parallax-frame>
            <Image src="/images/training-300.webp" alt="Advanced East+West Yoga teacher training practice" fill sizes="50vw" data-parallax />
          </div>
          <div className="integrity-copy" data-reveal>
            <h2 id="integrity-title">Integrity<br />in action.</h2>
            <p className="lead">A certificate is only the beginning. Integrity lives in how we teach, practise and care for one another.</p>
            <p>We pay our trainers above the industry average and select teachers who embody the values they share. The result is a training held to exceptional standards, from first practice to final teaching.</p>
            <a className="text-link light" href="#apply">Talk to our training director <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section className="teachers section-fit" id="teachers" aria-labelledby="teachers-title">
          <div className="shell teachers-layout">
            <div className="teachers-heading" data-reveal>
              <h2 id="teachers-title">Wisdom,<br />shared generously.</h2>
              <p>Hand-selected master teachers from India and major cities around the world bring deep knowledge and lived experience to every programme.</p>
            </div>
            <div className="teacher-list" data-teacher-list>
              {teachers.map((teacher) => (
                <article className="teacher" key={teacher.name}>
                  <div className="teacher-photo">
                    <Image src={teacher.image} alt={teacher.name} fill sizes="(max-width: 700px) 44vw, 22vw" />
                  </div>
                  <h3>{teacher.name}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="closing fit-footer" id="apply" aria-labelledby="apply-title" data-hide-header>
          <div className="closing-photo" data-parallax-frame>
            <Image src="/images/thailand.webp" alt="Beachfront island retreat in Koh Samui, Thailand" fill sizes="50vw" data-parallax />
          </div>
          <div className="closing-content" data-reveal>
            <h2 id="apply-title">Your next chapter<br />starts with a conversation.</h2>
            <p>Questions about certification, destinations or which training is right for you? Prepare a free enquiry for our training director.</p>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
