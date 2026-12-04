import SitePage from "../site-page";

export const metadata = { title: "News" };

export default function News() {
  return (
    <SitePage path="/news" heading="News">
      <h2>We got some news for ya...</h2>
      <p>actually none</p>
    </SitePage>
  );
}
