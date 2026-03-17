import ProjectPageTemplate from "@/templates/ProjectPageTemplate";
import beforeDriveway from "@/assets/before-driveway.jpg";
import afterDriveway from "@/assets/after-driveway.jpg";

export default function GravelDrivewayNewtonMearns() {
  return (
    <ProjectPageTemplate
      metaTitle="Gravel Driveway Newton Mearns Project | AB Paving Glasgow"
      metaDescription="See our completed gravel driveway project in Newton Mearns. Decorative golden flint stone, block edging, and professional sub-base installation. Free quotes."
      title="Gravel Driveway Installation — Newton Mearns"
      location="Newton Mearns"
      postcode="G77"
      serviceType="Gravel Driveway"
      materials="Golden Flint Decorative Stone"
      duration="2 Days"
      cost="£2,400"
      description="This Newton Mearns project involved the installation of a new gravel driveway for a well-presented detached property where the customer wanted an attractive, low-maintenance alternative to block paving at a more accessible price point. After discussing the options, we specified golden flint decorative stone — a warm-toned aggregate that complemented the sandstone and brick of the property beautifully — with block edging for a more formal finish."
      heroImage={afterDriveway}
      beforeImage={beforeDriveway}
      afterImage={afterDriveway}
      steps={[
        { num: "01", title: "Site Assessment", desc: "We visited the Newton Mearns property to assess the existing lawn area (the driveway was a new installation rather than a replacement), check ground conditions, and discuss stone type and edging options." },
        { num: "02", title: "Excavation", desc: "The lawn area designated for the driveway was excavated to a depth of 150mm. All topsoil was removed and taken off-site." },
        { num: "03", title: "Block Edging", desc: "Buff block paving edgings were laid on a concrete haunch around the full perimeter of the new driveway, providing an attractive and solid boundary for the gravel." },
        { num: "04", title: "Weed Membrane & Sub-base", desc: "A professional weed-suppressing membrane was laid, followed by a 100mm compacted MOT Type 1 sub-base to provide stable, long-lasting support for the gravel surface." },
        { num: "05", title: "Gravel Laying", desc: "Golden flint decorative stone was spread and hand-raked to an even 50mm depth across the full driveway area. The surface was checked for level and dressed to a clean finish." },
      ]}
      results={[
        "New driveway created from former lawn area",
        "Block paving edging giving a premium, formal boundary",
        "Professional weed membrane — effective long-term weed suppression",
        "100mm compacted sub-base — stable surface for vehicle use",
        "Golden flint stone complementing property exterior perfectly",
        "Fully permeable — compliant with Scottish planning requirements",
        "Completed in 2 days with minimal disruption",
        "Customer very happy — excellent kerb appeal at an affordable cost",
      ]}
      relatedServiceLink="/gravel-driveways-glasgow"
      relatedServiceLabel="Gravel Driveways Glasgow"
      locationLink="/driveways-newton-mearns"
    />
  );
}
