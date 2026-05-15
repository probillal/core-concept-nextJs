import Image from "next/image";

const AboutPage = () => {
  return (
    <div>
      <h2>This is about page</h2>
      <Image src="/panda.png" alt="Panda" width={500} height={300} />
    </div>
  );
};

export default AboutPage;
