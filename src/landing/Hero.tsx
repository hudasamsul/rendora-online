import { Scenery } from './Scenery'

export function Hero() {
  return (
    <section id="beranda">
      <Scenery
        className="aspect-5/7 max-h-[44rem] min-h-[30rem] w-full rounded-panel sm:aspect-3/2 sm:min-h-0 lg:aspect-2/1 lg:max-h-none"
        photoClass="object-[72%_50%] lg:object-center"
        title={
          <h1 className="hero-title absolute inset-x-0 bottom-[51.5%] text-center text-[18cqw] leading-[0.72] font-black tracking-[-0.02em] lg:right-auto lg:bottom-[48%] lg:left-[6%] lg:text-[17cqw]">
            RENDORA
          </h1>
        }
      >
        <div className="absolute inset-0 bg-linear-to-t from-ink/95 via-ink/65 via-40% to-transparent to-52% lg:hidden" />
        <div className="hero-text absolute inset-x-0 bottom-0 px-5 pb-6 max-lg:text-center sm:pb-10 lg:top-[55.5%] lg:right-auto lg:left-[6.7%] lg:w-[36%] lg:p-0">
          <p className="text-base leading-snug font-semibold text-balance min-[22.5rem]:text-lg sm:text-xl lg:text-[clamp(1.05rem,1.9cqw,1.5rem)]">
            Template video lirik siap pakai. Putar dulu, masukkan fotomu, lalu bayar per video.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 max-lg:justify-center lg:mt-[2cqw] lg:w-max">
            <a href="#template" className="btn bg-lime text-ink hover:bg-white active:bg-sand">Putar template</a>
            <a href="#cara-kerja" className="btn border border-white bg-ink/70 hover:bg-white hover:text-ink active:bg-sand">Lihat cara kerja</a>
          </div>
        </div>
      </Scenery>
    </section>
  )
}
