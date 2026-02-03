const Gallery = () => {
  const images = [
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAPz9nhqmQazbByYOsR0qShBCdRw8zJPoJhN_-o4b3cRas-irAiXLlfYMrQX9XaLPE_ecitWkSU6B8VzDE87xScBTkSmL0ypbR3GgdDfcq1XGG5SQrP2Aiea6rF34bN9wq-v3zWsMi71vlgQ31E75HYN9ASYm2C0dz-68LIjqcgvxakP7KU6pbOnECy-udXsrAZeHOU0ADMu2HJRGT65w6WlCf2RDyXY2vmHC7a8pDiuI5TXQdLAp_QC7kqRx2V1MRQ9JzVOEkYq_Km",
      alt: "A group of friends laughing while stirring cocktails"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_39XaHLRICUapsz3my0SYYR-AeM5tUJW9K_WthyN3UJl8BeH0hSkaBad-diYMCCVgfoxZn40eH88x9_oN2ZRst8d1uL2oe7oGeeV1HNTirHt6zQwJMJlKYX8Y2pptgoqbICGwdSuXwj14gUdYm7VCMNKzGSaMQQyArB9yJvwlKNb0ufZhqOcRN6gFH65NBKE3syF3_A_hGYkC6evCWpsCVfOTWWNP8qstn_1GxPCn-nLwAgYXwGHmfx2TE-Bki4RrrRjrVJDNGV0y",
      alt: "Close up of a cocktail shaker mid-motion with splashes"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZSY2Y-dPPRtMHvy4WqMaqTHdnv-630xCCBrSO0sq3_TNLFsRYv0fP_Y_Pa7FTGrZ_mrhO1Iom2v_KXopb19rnkK8Uf8DuoS71FZ7lz0sjZrgfEPvXwYlG5SA4H9zZIoHtDvXayu2vkosy_fNqetxIm1pvPzRwzAFgGBczvb8ln41_6yvdqWybgCTLC0cf4LiKJRa8Uf18EaR8cZTRAfrLOf1l3uwhLbDZwKHy1QtQ7E3Pk6zeQ9L-dujRT8UjRxruk868FWA-kNPk",
      alt: "Vertical shot of multiple colorful cocktails lined up on a bar",
      rowSpan: true
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAQ36qkdpB_x1QZpWdKeyLJymHsaB8sNK9Hi6cQPowGkDIg4OFkKmtVFavPaoz9onrlFOtmtKVS4WMB7ekoMxW95XhwCzanE-_MssizKNIJrnNoOchZew0mt9GdGOZR-uCw2eCUfgCFES-aggmyGq3iEDf8te9lUzTzGOScGNeSHtM-4ugpfVs12tdxuTy5upnTlrP95OPp8E464hEuksxLcSgcYmfMGAWDg_GR3BfoBWPi0R7VaEOH1lL6ry2WgFphCIiKRB0WGmIW",
      alt: "A mixologist torching a sprig of rosemary for a garnish"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVkfKEO5KChQpUfti1JORCfU0tMeXN8rSJtHznzuC5YgdwB6r3X8PvKZ6OrVh7C1PWCwpa6s6xPlmuU_DypS-aIFeXlmS2upgpFEnCwHglrkqw0FXcveN84ovViMNlMY6Iu1bXcieoyYFV3VSO9sITdRyOn-iz4xURZQUXlRJ07JxzBxC_fhmIM_tfSLk7Fu3zNFZVKQQ7kTYlwLGjOWw2AGkVFDi6oiWObDMlgCXs387ti-frwi1Kt3jyFiUF-xvWnkVou9HGwMOt",
      alt: "A person pouring a crystal clear drink into a coupe glass"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAgrAajlmbcqaXNIE5-jUbJA1KCPTNzXYwruY1iNTXzdY2r-orl2HLCqXXbpaFsSVivTtc2oaLHrPrY5W8kBANSEeg1tio7Ey1pJBaDt9vdMqgYwVtQelUR5W5ghg6LNnj-Q9hR4-HmY_zq4jvXolZwQVGELuGEAV33d4nRnm2C-fr0W8Rzu_kHQ6lpq1WtNKkdal6SmzpBpKUgeUxS5LlnMx8qFL3OMtb9bHntePPMBOWoB9zgWgGwa0qA5xKRF6GNlGSEKkhynFAm",
      alt: "Close up of copper barware tools neatly arranged"
    },
    {
      src: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfdsE9Ppz47zl3as6oKt3bMgUESeuczwPHQTQj5mny-wJ4o5gX56bechR56gr96nxUPFl6_ZGCBPtsFXYck7DM6pDRLxODDfWRcXB7RW1IOgM2J6SAu3Kxki7a3mx14NdJZ7qkhRYqeSKOq8NFuzGsuWeVDOw-5eh7qmvUyVWqXi0RZCYrp5KHayeLadsw__5Bk91G6eBzPNvyejEoRcCWLE8ulkqx67DH0ygXesXq3an2UhXRqm3JvkiA9PtNEAzSP3mLnk1y702k",
      alt: "Bartender smiling while handing a cocktail to a student"
    }
  ];

  return (
    <section className="py-20 bg-background-dark" id="gallery">
      <div className="max-w-[1200px] mx-auto px-4 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="text-white text-4xl font-bold uppercase italic">The Scene</h2>
            <p className="text-gray-400">Glimpses into our vibrant workshop atmosphere</p>
          </div>
          <a className="text-primary font-bold flex items-center gap-2 hover:underline" href="#">
            Follow @MixologyMaster <span className="material-symbols-outlined">arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`aspect-square overflow-hidden rounded-lg ${image.rowSpan ? 'md:row-span-2' : ''}`}
            >
              <img
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                data-alt={image.alt}
                src={image.src}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
