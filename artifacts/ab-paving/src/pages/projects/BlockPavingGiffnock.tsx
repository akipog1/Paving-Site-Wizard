import ProjectPageTemplate from "@/templates/ProjectPageTemplate";
import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";

export default function BlockPavingGiffnock() {
  return (
    <ProjectPageTemplate
      metaTitle="Block Paving Driveway Giffnock Project | AB Paving Glasgow"
      metaDescription="See our completed block paving driveway project in Giffnock. Marshalls Tegula charcoal blocks, herringbone pattern, full sub-base. Free quotes available."
      title="Block Paving Driveway — Giffnock"
      location="Giffnock"
      postcode="G46"
      serviceType="Block Paving Driveway"
      materials="Marshalls Tegula Charcoal"
      duration="4 Days"
      cost="£5,200"
      description="A full block paving driveway installation for a large detached property in Giffnock. The previous tarmac driveway was cracked, poorly drained, and gave the property a tired appearance. The customer wanted a premium finish that would complement the stone exterior of their home and add lasting kerb appeal. We specified Marshalls Tegula charcoal blocks in a classic herringbone pattern with charcoal kerb edging for a sharp, formal finish."
      heroImage={afterDriveway}
      beforeImage={beforeDriveway}
      afterImage={afterDriveway}
      steps={[
        { num: "01", title: "Free Site Visit & Consultation", desc: "We visited the Giffnock property, assessed the existing tarmac surface and sub-grade, and discussed design options including block colour, pattern, and edging styles with the customer." },
        { num: "02", title: "Excavation", desc: "The existing tarmac driveway was excavated and removed. Ground was excavated to a depth of 250mm to allow for the full sub-base and block paving build-up." },
        { num: "03", title: "Sub-base Installation", desc: "A 150mm compacted MOT Type 1 sub-base was installed across the full driveway area, with drainage channels positioned to direct surface water to the existing road drain." },
        { num: "04", title: "Edge Restraints", desc: "Charcoal block edgings were laid on a concrete foundation around the full perimeter, giving the driveway a crisp, formal border and containing the block paving securely." },
        { num: "05", title: "Block Laying", desc: "Marshalls Tegula charcoal blocks were laid in a herringbone pattern across the full driveway area, precisely cut at the edges using a block splitter and disc cutter." },
        { num: "06", title: "Jointing & Compaction", desc: "Kiln-dried jointing sand was swept into the joints, and the full surface was compacted using a plate compactor to lock the blocks in position. The surface was given a final clean." },
      ]}
      results={[
        "Old tarmac fully removed and disposed of responsibly",
        "150mm compacted MOT Type 1 sub-base — built to last 30+ years",
        "Marshalls Tegula charcoal blocks — premium durable finish",
        "Classic herringbone pattern with charcoal block edging",
        "Drainage solution installed — no more pooling water",
        "Full project completed in 4 days",
        "Property kerb appeal dramatically improved",
        "Customer awarded 5-star review — delighted with the result",
      ]}
      relatedServiceLink="/block-paving-driveways"
      relatedServiceLabel="Block Paving Driveways Glasgow"
      locationLink="/driveways-giffnock"
    />
  );
}
