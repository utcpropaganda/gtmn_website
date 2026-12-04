import Image from "next/image";
import SitePage from "./site-page";

export const metadata = { title: "Home" };

export default function Home() {
  return (
    <SitePage path="/" heading="Home">
      <h3><i>Welcome to Georgia Tech Musicians Network - Connecting music lovers with one another since 1994!</i></h3>
      <h2 className="about-heading">Who are we?</h2>
      <div className="boxes">
        <section className="about-box" aria-label="Meetings and history">
          <Image src="/images/Windows95/People.ico" alt="" width={32} height={32} unoptimized />
          <p>
            We meet every Monday at 7PM by the practice rooms!
            That&apos;s on the second floor of the Student Center, past Dancing Goats and 91.1 WREK.
            Come to hear updates for the organization, upcoming local events, and talk with other folks.
            Members are encouraged to come and non-members are welcome too :)
          </p>
          <p>GTMN does this and that</p>
          <p>
            GTMN established Under the Couch, a live venue that started in 1995, previously locating
            under the Allen J. Counch Building on West Campus. In the fall of 2010, UTC was moved to
            the old Wenn Student Center by replacing the Music Listening room. After the 2020
            demolition of the student center, UTC is displaced, but we still host events for our
            beloved Yellow Jackets (wikipedia).
          </p>
        </section>
        <section className="discord-box">
          <Image src="/images/Windows95/Earth%20(4%20colors).ico" alt="" width={32} height={32} unoptimized />
          <h4>Discord</h4>
          <p>
            [Insert Image] Our Discord server is a great way to stay connected.
            Talk about your favorite artist, find that desperately needed drummer for your band,
            or get yourself a music teacher (or students!)
          </p>
        </section>
        <section className="instagram-box">
          <Image src="/images/Windows95/INFO.ico" alt="" width={32} height={32} unoptimized />
          <h4>Instagram</h4>
          <p>[Image w link] We post all our events here, so you never miss out!</p>
        </section>
      </div>
    </SitePage>
  );
}
