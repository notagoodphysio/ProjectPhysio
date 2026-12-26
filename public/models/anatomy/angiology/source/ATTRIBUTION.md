# NOTAGOODPHYSIO — Angiology model and data attribution

## Z-Anatomy-derived regional layers

Source repository: https://github.com/nqwrc/3d-anatomy

Original assets:
- https://raw.githubusercontent.com/nqwrc/3d-anatomy/master/public/models/cardiovascular.glb
- https://raw.githubusercontent.com/nqwrc/3d-anatomy/master/public/models/lymphatic.glb
- https://raw.githubusercontent.com/nqwrc/3d-anatomy/master/public/models/License.txt

Required attribution, as supplied:
- BodyParts3D - The Database Center for Life Science - CC-BY-SA 2.1 Japan
- Z-Anatomy - The open source atlas of anatomy - CC-BY-SA 4.0
- Z-Anatomy project: https://github.com/LluisV/Z-Anatomy
- Source layer derivative licence: Creative Commons Attribution-ShareAlike 4.0 International, https://creativecommons.org/licenses/by-sa/4.0/

The full original upstream notice is included as Z-Anatomy-LICENSE.txt. It identifies other upstream components with distinct licence terms, including separately noncommercial kidney and inner-ear models. The four intrarenal artery/vein meshes have been conservatively excluded from the cardiovascular layer because kidney-specific provenance was not established. Their mesh references and unreferenced compressed buffer data were removed; remaining geometry buffers, native transforms and node identifiers were retained. The lymphatic layer is the unmodified source GLB. Runtime recolouring and filtering are educational presentation modifications. No unrelated kidney/inner-ear models were imported. Confirm object-specific upstream provenance before wider commercial redistribution.

## Human Reference Atlas (HRA / HuBMAP), 3D Reference Organs v1.3

Source library: https://humanatlas.io/3d-reference-library

Original publisher: HuBMAP, NIH funded. The models are original v1.3 GLBs, unchanged. Each original publisher README, metadata JSON and ontology crosswalk CSV is provided here. Read the author list and DOI in each original README; creator names include Kristen Browne and (for blood vasculature) Heidi Schlehlein as listed by the publisher.

- Male blood vasculature: https://lod.humanatlas.io/ref-organ/blood-vasculature-male/v1.3
- Female blood vasculature: https://lod.humanatlas.io/ref-organ/blood-vasculature-female/v1.3
- Male heart: https://lod.humanatlas.io/ref-organ/heart-male/v1.3
- Female heart: https://lod.humanatlas.io/ref-organ/heart-female/v1.3

Licence: CC BY 4.0, https://creativecommons.org/licenses/by/4.0/
Presentation modifications: runtime colour, selection, camera and clipping only. Male/female blood and heart are separate source views; no cross-source registration is asserted.

## BodyParts3D, original model data

Required current attribution: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International".
Official licence and database README: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html
Original source archive: https://dbarchive.biosciencedbc.jp/data/bodyparts3d/LATEST/isa_BP3D_4.0_obj_99.zip
Current licence: https://creativecommons.org/licenses/by/4.0/

Converted directly from the individual OBJ meshes in IS-A version 4.0 / reduction 99. The converted GLB contains 997 source-labelled arterial and venous mesh objects. OBJ header labels, FJ identifiers and FMA concept IDs are retained in the inventory. Numeric positions transformed from source millimetres into metres with x,z,-y axis conversion; polygon fans were triangulated where applicable, and display normals are recomputed. No geometry sculpting, invented anatomy or cross-source registration. The original IS-A and PART-OF mapping text and official README are bundled. PART-OF raw geometry is not duplicated: archive central-directory comparison indicated overlapping OBJ filenames, and independent registration/coverage is not asserted. Direct BodyParts3D-derived GLB follows current CC BY 4.0; the historical attribution remains in the Z-Anatomy notices for that separate derivative.

## ASCT+B terminology tables, not meshes

Blood vasculature v1.11 (Griffin Weber, Sujin Lee, Rajeev Malhotra): https://doi.org/10.48539/HBM837.SFMZ.439
Lymph vasculature v1.6 (Dhruv Singhal, Maxim Itkin, Avinash Boppana): https://doi.org/10.48539/HBM456.NQPQ.293
Creative Commons Attribution 4.0 International. The original CSVs and publisher metadata/README files are included; searchable terms are extracted and deduplicated by source table, term and ontology ID. The displayed hierarchy is a source table path, not necessarily a physiological flow sequence or an anatomical part-of assertion. No mesh is implied by an ontology term.

## References and teaching content

Original short explanatory profiles, quizzes and circulation schematics are written for NOTAGOODPHYSIO. Key open reading references are linked in the module:
- OpenStax Anatomy & Physiology 2e, sections 19.1, 19.3, 20.1, 20.5, 21.1: https://openstax.org/books/anatomy-and-physiology-2e
- Human Reference Atlas and BodyParts3D source documentation above.
- Reference terminology aligns with the published HRA crosswalk and source FMA/UBERON IDs where present, not a manually adjudicated complete Terminologia Anatomica mapping.

Images retain their individual original licences and author credits: see ../imaging/IMAGING-ATTRIBUTION.md.

Draco decoder assets come from the project's installed three.js distribution, with three.js MIT licence and Google Draco Apache-2.0 licence supplied in ../draco/. See https://github.com/google/draco.

No AI-generated radiology, no simulated scan, no third-party Sketchfab candidate, and no endorsement by any source creator is asserted. The atlas is educational, not diagnostic, not a clinical measurement system.
