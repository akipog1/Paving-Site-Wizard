import ProjectPageTemplate from "@/templates/ProjectPageTemplate";
import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";

export default function GravelDrivewayEastKilbride() {
  return (
    <ProjectPageTemplate
      metaTitle="Gravel Driveway East Kilbride Project | AB Paving Glasgow"
      metaDescription="See our completed gravel driveway project in East Kilbride. Full excavation, weed membrane, crushed granite gravel, and timber edging. Free quotes available."
      title="Gravel Driveway Installation — East Kilbride"
      location="East Kilbride"
      postcode="G74"
      serviceType="Gravel Driveway"
      materials="Crushed Granite"
      duration="2 Days"
      cost="£1,800"
      description="This East Kilbride project involved the full removal of a tired, weed-ridden concrete driveway and replacement with a professional crushed granite gravel installation. The customer was looking for a cost-effective option that would drain well, look attractive, and require minimal ongoing maintenance. The crushed granite chosen complemented the grey stone exterior of the property perfectly."
      heroImage={afterDriveway}
      beforeImage={beforeDriveway}
      afterImage={afterDriveway}
      steps={[
        { num: "01", title: "Site Survey & Consultation", desc: "We visited the property in East Kilbride to assess the existing concrete surface, check drainage, and discuss gravel type options with the customer. The customer chose 20mm crushed granite for its durability and appearance." },
        { num: "02", title: "Removal & Excavation", desc: "The old concrete driveway was broken up and removed using a mini-digger. The area was then excavated to a depth of 150mm to allow for sub-base and gravel installation." },
        { num: "03", title: "Edging Installation", desc: "Pressure-treated timber edging was installed around the full perimeter to contain the gravel and give the driveway a clean, defined border." },
        { num: "04", title: "Weed Membrane", desc: "A heavy-duty professional-grade weed-suppressing membrane was laid across the full excavated area, overlapped at joints and secured at edges." },
        { num: "05", title: "Sub-base & Gravel", desc: "A 100mm compacted MOT Type 1 sub-base was installed, followed by a 50mm layer of 20mm crushed granite gravel, hand-raked to an even depth across the full area." },
      ]}
      results={[
        "Full removal of damaged concrete — area clean and level",
        "Professional sub-base providing long-term stability",
        "Heavy-duty weed membrane installed — minimal future weed maintenance",
        "Crushed granite laid to 50mm depth — stable and attractive finish",
        "Timber perimeter edging containing gravel effectively",
        "Excellent drainage performance — fully permeable surface",
        "Project completed in 2 days with minimal disruption",
        "Customer delighted — dramatic improvement in driveway appearance",
      ]}
      relatedServiceLink="/gravel-driveways-glasgow"
      relatedServiceLabel="Gravel Driveways Glasgow"
      locationLink="/driveways-east-kilbride"
    />
  );
}
