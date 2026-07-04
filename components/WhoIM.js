import Reveal from "./Reveal";
import RevealImage from "./RevealImage";

export default function WhoIM() {
  return (
    <div className="flex flex-wrap items-center justify-center flex-col lg:flex-row">
      <Reveal className="w-full lg:w-1/2 flex items-center justify-center flex-col my-10 lg:gap-10">
        <div className="flex items-center m-auto justify-center w-11/12 lg:w-4/5">
          <p className="leading-relaxed text-base lg:text-lg opacity-85">
            As a leading contributor to changing how small businesses go online, we
            understand the importance of consecutive self-reinvention. We invest in
            next-generation capabilities that sharpen our differentiation and growth,
            and in specialised skills that solve real problems for our clients. Our
            goal is to offer sustainable, meaningful value in every direction we build.
          </p>
        </div>
      </Reveal>
      <Reveal className="w-full lg:w-1/2 flex items-center justify-center" delay={150}>
        <RevealImage
          src="/about.png"
          alt="About Softtechnix"
          width={420}
          height={520}
          className="lg:p-10 lg:w-3/4 w-full rounded-xl"
        />
      </Reveal>
    </div>
  );
}
