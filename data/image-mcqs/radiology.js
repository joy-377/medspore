// User-approved preliminary image-MCQ shortlist; see audit report.
export default [
  {
    "id": "RAD-Q-900001",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Air-space disease",
    "chapter": "Air-space disease",
    "level": "Hard",
    "prompt": "A patient presents with fever and productive cough. Review this chest radiograph. Which anatomic lobe is primarily involved?",
    "options": [
      "Right upper lobe",
      "Right lower lobe",
      "Right middle lobe",
      "Left lingula"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/X-ray_of_lobar_pneumonia.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_lobar_pneumonia.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of lobar pneumonia.jpg",
      "author": "Mikael Häggström, MD",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The opacity is localized to the right middle lobe in this case.",
      "details": [
        "The right heart border is adjacent to the medial segment of the right middle lobe; its obscuration can localize air-space disease.",
        "An air bronchogram can occur when alveoli fill with exudate but bronchi remain aerated."
      ],
      "whyOthers": [
        {
          "option": "Right upper lobe",
          "reason": "Upper-lobe disease more often projects above the horizontal fissure."
        },
        {
          "option": "Right lower lobe",
          "reason": "Lower-lobe consolidation may obscure the right hemidiaphragm."
        },
        {
          "option": "Left lingula",
          "reason": "The lingula lies beside the left heart border."
        }
      ],
      "ruleOut": [
        "Right upper lobe: Upper-lobe disease more often projects above the horizontal fissure.",
        "Right lower lobe: Lower-lobe consolidation may obscure the right hemidiaphragm.",
        "Left lingula: The lingula lies beside the left heart border."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0001",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900002",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Air-space disease",
    "chapter": "Air-space disease",
    "level": "Moderate",
    "prompt": "A febrile patient has this frontal chest radiograph. Which structure is most likely to lose its normal silhouette because of the distribution of the consolidation?",
    "options": [
      "Right cardiac border",
      "Right hemidiaphragm",
      "Left cardiac border",
      "Aortic knob"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Pneumnia1.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumnia1.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumnia1.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Lingular air-space opacity lies directly adjacent to the left heart margin.",
      "details": [
        "The lingula is part of the left upper lobe, not a separate middle lobe.",
        "Silhouette loss requires the opacity and the normal soft-tissue interface to be in direct contact."
      ],
      "whyOthers": [
        {
          "option": "Right cardiac border",
          "reason": "This interface localizes predominantly to the right middle lobe."
        },
        {
          "option": "Right hemidiaphragm",
          "reason": "This is more typical of an adjacent right basal opacity."
        },
        {
          "option": "Aortic knob",
          "reason": "The aortic knob is an upper mediastinal interface, not the characteristic lingular interface."
        }
      ],
      "ruleOut": [
        "Right cardiac border: This interface localizes predominantly to the right middle lobe.",
        "Right hemidiaphragm: This is more typical of an adjacent right basal opacity.",
        "Aortic knob: The aortic knob is an upper mediastinal interface, not the characteristic lingular interface."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0002",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900003",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Pleural disease",
    "chapter": "Pleural disease",
    "level": "Moderate",
    "prompt": "A patient with dyspnea has an upright radiograph demonstrating the abnormality shown. What is the compartment occupied by the abnormal fluid?",
    "options": [
      "Esophageal lumen",
      "Pulmonary alveoli",
      "Pleural space",
      "Pericardial sac"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Effusionhalf.PNG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Effusionhalf.PNG",
      "alt": "Medical reference image",
      "filename": "Effusionhalf.PNG",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The large left-sided collection is a pleural effusion, external to lung parenchyma.",
      "details": [
        "Free fluid typically layers dependently and can produce a meniscus on an upright radiograph.",
        "Ultrasound can identify septations and guide sampling when clinically indicated."
      ],
      "whyOthers": [
        {
          "option": "Esophageal lumen",
          "reason": "Esophageal fluid does not form a dependent hemithoracic pleural opacity."
        },
        {
          "option": "Pulmonary alveoli",
          "reason": "Alveolar filling more often produces air-space opacities rather than a dependent pleural collection."
        },
        {
          "option": "Pericardial sac",
          "reason": "Pericardial fluid may enlarge the cardiac silhouette but does not produce a pleural meniscus."
        }
      ],
      "ruleOut": [
        "Esophageal lumen: Esophageal fluid does not form a dependent hemithoracic pleural opacity.",
        "Pulmonary alveoli: Alveolar filling more often produces air-space opacities rather than a dependent pleural collection.",
        "Pericardial sac: Pericardial fluid may enlarge the cardiac silhouette but does not produce a pleural meniscus."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0003",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900004",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Pleural disease",
    "chapter": "Pleural disease",
    "level": "Hard",
    "prompt": "Compare the serial chest radiographs before and after pleural drainage. Which finding most directly indicates successful re-expansion of the affected lung?",
    "options": [
      "New lobar air bronchograms",
      "Increasing pleural air",
      "Reduction of the pleural air space",
      "Progressive mediastinal displacement away from the affected side"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Chest_X-ray_of_pneumothorax.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_of_pneumothorax.png",
      "alt": "Medical reference image",
      "filename": "Chest X-ray of pneumothorax.png",
      "author": "Alex Bonilla, Alexander J. Blair, Suliman M. Alamro, Rebecca A. Ward, Michael B. Feldman, Richard A. Dutko, Theodora K. Karagounis, Adam L. Johnson, Erik E. Folch & Jatin M. Vyas",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Restoration of lung apposition toward the chest wall demonstrates re-expansion.",
      "details": [
        "Pneumothorax is recognized by a visceral pleural line with absent peripheral vascular markings.",
        "Serial images help assess response and detect recurrence after drainage."
      ],
      "whyOthers": [
        {
          "option": "New lobar air bronchograms",
          "reason": "Air bronchograms suggest air-space filling, not specifically re-expansion."
        },
        {
          "option": "Increasing pleural air",
          "reason": "A larger air space suggests persistent or recurrent pneumothorax."
        },
        {
          "option": "Progressive mediastinal displacement away from the affected side",
          "reason": "This raises concern for increasing intrathoracic pressure rather than improvement."
        }
      ],
      "ruleOut": [
        "New lobar air bronchograms: Air bronchograms suggest air-space filling, not specifically re-expansion.",
        "Increasing pleural air: A larger air space suggests persistent or recurrent pneumothorax.",
        "Progressive mediastinal displacement away from the affected side: This raises concern for increasing intrathoracic pressure rather than improvement."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0004",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900005",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Thoracic CT",
    "chapter": "Thoracic CT",
    "level": "Moderate",
    "prompt": "Review this axial thoracic CT in standard radiological orientation. On which side is the pleural air collection?",
    "options": [
      "Bilateral",
      "Midline only",
      "Patient’s right",
      "Patient’s left"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pneumothorax.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumothorax.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumothorax.jpg",
      "author": "Clinical Cases",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The collection on the right side of the displayed axial image corresponds to the patient’s left.",
      "details": [
        "Axial CT images are conventionally viewed as if looking from the patient’s feet.",
        "Pleural air lies outside the visceral pleura; the chest tube in this case is already in place."
      ],
      "whyOthers": [
        {
          "option": "Bilateral",
          "reason": "The source depicts a left-sided collection, not bilateral pneumothoraces."
        },
        {
          "option": "Midline only",
          "reason": "A pneumothorax occupies a hemithoracic pleural space rather than the midline."
        },
        {
          "option": "Patient’s right",
          "reason": "Right-sided anatomy appears on the viewer’s left in conventional axial orientation."
        }
      ],
      "ruleOut": [
        "Bilateral: The source depicts a left-sided collection, not bilateral pneumothoraces.",
        "Midline only: A pneumothorax occupies a hemithoracic pleural space rather than the midline.",
        "Patient’s right: Right-sided anatomy appears on the viewer’s left in conventional axial orientation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0005",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900006",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Diffuse lung opacities",
    "chapter": "Diffuse lung opacities",
    "level": "Moderate",
    "prompt": "Following a major inflammatory insult, a patient develops acute hypoxemia and the radiographic pattern shown. Echocardiography does not suggest left ventricular failure. Which process best accounts for the pulmonary opacities?",
    "options": [
      "Isolated unilateral pleural air",
      "Increased plasma oncotic pressure",
      "Chronic mucus retention in dilated bronchi",
      "Increased alveolar-capillary permeability"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/ARDS_X-Ray.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ARDS_X-Ray.jpg",
      "alt": "Medical reference image",
      "filename": "ARDS X-Ray.jpg",
      "author": "Samir",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Acute respiratory distress syndrome produces permeability-related pulmonary edema.",
      "details": [
        "Diffuse alveolar damage is a common pathological correlate, although not required for the clinical diagnosis.",
        "Imaging alone cannot establish ARDS; timing, oxygenation and exclusion of primarily hydrostatic edema are required."
      ],
      "whyOthers": [
        {
          "option": "Isolated unilateral pleural air",
          "reason": "Pneumothorax causes regional lucency, not diffuse air-space filling."
        },
        {
          "option": "Increased plasma oncotic pressure",
          "reason": "Higher oncotic pressure tends to retain fluid intravascularly."
        },
        {
          "option": "Chronic mucus retention in dilated bronchi",
          "reason": "Bronchiectasis is a structural airway abnormality and does not explain this acute diffuse syndrome."
        }
      ],
      "ruleOut": [
        "Isolated unilateral pleural air: Pneumothorax causes regional lucency, not diffuse air-space filling.",
        "Increased plasma oncotic pressure: Higher oncotic pressure tends to retain fluid intravascularly.",
        "Chronic mucus retention in dilated bronchi: Bronchiectasis is a structural airway abnormality and does not explain this acute diffuse syndrome."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0006",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900007",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Opportunistic infections",
    "chapter": "Opportunistic infections",
    "level": "Hard",
    "prompt": "A patient with advanced untreated HIV has progressive dyspnea, dry cough and this radiograph. Which organism is the most likely cause?",
    "options": [
      "Haemophilus influenzae",
      "Aspergillus fumigatus",
      "Pneumocystis jirovecii",
      "Streptococcus pneumoniae"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/PCP_CAP_CXR.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:PCP_CAP_CXR.JPG",
      "alt": "Medical reference image",
      "filename": "PCP CAP CXR.JPG",
      "author": "Samir धर्म",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Diffuse interstitial pulmonary abnormalities in this clinical setting favor Pneumocystis pneumonia.",
      "details": [
        "High-resolution CT commonly demonstrates bilateral ground-glass opacities.",
        "A respiratory specimen can be evaluated by staining or PCR; interpretation depends on clinical context."
      ],
      "whyOthers": [
        {
          "option": "Haemophilus influenzae",
          "reason": "This typically produces bacterial respiratory infection rather than the classic advanced-HIV diffuse pattern."
        },
        {
          "option": "Aspergillus fumigatus",
          "reason": "Invasive aspergillosis may produce nodules with a halo sign, especially in neutropenia."
        },
        {
          "option": "Streptococcus pneumoniae",
          "reason": "Pneumococcal infection more often causes acute bacterial consolidation."
        }
      ],
      "ruleOut": [
        "Haemophilus influenzae: This typically produces bacterial respiratory infection rather than the classic advanced-HIV diffuse pattern.",
        "Aspergillus fumigatus: Invasive aspergillosis may produce nodules with a halo sign, especially in neutropenia.",
        "Streptococcus pneumoniae: Pneumococcal infection more often causes acute bacterial consolidation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0007",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900008",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial trauma",
    "chapter": "Intracranial trauma",
    "level": "Moderate",
    "prompt": "A patient deteriorates after blunt head trauma. Review the noncontrast CT. Which vessel is classically associated with this type of extra-axial collection?",
    "options": [
      "Bridging veins",
      "Lenticulostriate arteries",
      "Middle meningeal artery",
      "Anterior communicating artery"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Traumatic_acute_epidual_hematoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Traumatic_acute_epidual_hematoma.jpg",
      "alt": "Medical reference image",
      "filename": "Traumatic acute epidual hematoma.jpg",
      "author": "Jpogi",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A traumatic epidural hematoma classically results from middle meningeal arterial injury.",
      "details": [
        "The collection usually has a lentiform configuration limited by cranial sutures.",
        "A lucid interval can occur, but its absence does not exclude the diagnosis."
      ],
      "whyOthers": [
        {
          "option": "Bridging veins",
          "reason": "These are classically implicated in subdural hematoma."
        },
        {
          "option": "Lenticulostriate arteries",
          "reason": "These are associated with deep hypertensive intraparenchymal hemorrhage."
        },
        {
          "option": "Anterior communicating artery",
          "reason": "Rupture commonly causes aneurysmal subarachnoid hemorrhage."
        }
      ],
      "ruleOut": [
        "Bridging veins: These are classically implicated in subdural hematoma.",
        "Lenticulostriate arteries: These are associated with deep hypertensive intraparenchymal hemorrhage.",
        "Anterior communicating artery: Rupture commonly causes aneurysmal subarachnoid hemorrhage."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0008",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900009",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial trauma",
    "chapter": "Intracranial trauma",
    "level": "Moderate",
    "prompt": "Review this noncontrast head CT after a fall. Which anatomic space contains the extra-axial blood in the depicted lesion?",
    "options": [
      "Within the ventricular system",
      "Between skull and dura",
      "Between arachnoid and pia",
      "Between dura and arachnoid"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Ct-scan_of_the_brain_with_an_subdural_hematoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ct-scan_of_the_brain_with_an_subdural_hematoma.jpg",
      "alt": "Medical reference image",
      "filename": "Ct-scan of the brain with an subdural hematoma.jpg",
      "author": "Lucien Monfils",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A subdural hematoma accumulates in the potential plane at the dura-arachnoid interface.",
      "details": [
        "Subdural collections can spread across sutures but are constrained by dural reflections such as the falx.",
        "Older age and cerebral atrophy increase susceptibility to tearing of bridging veins."
      ],
      "whyOthers": [
        {
          "option": "Within the ventricular system",
          "reason": "This describes intraventricular hemorrhage."
        },
        {
          "option": "Between skull and dura",
          "reason": "This is the epidural compartment."
        },
        {
          "option": "Between arachnoid and pia",
          "reason": "This is the subarachnoid space."
        }
      ],
      "ruleOut": [
        "Within the ventricular system: This describes intraventricular hemorrhage.",
        "Between skull and dura: This is the epidural compartment.",
        "Between arachnoid and pia: This is the subarachnoid space."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0009",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900010",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial hemorrhage",
    "chapter": "Intracranial hemorrhage",
    "level": "Hard",
    "prompt": "A patient presents with a sudden maximal-intensity headache. Review the noncontrast CT. Which intracranial compartment is the site of hemorrhage depicted?",
    "options": [
      "Subarachnoid space",
      "Pituitary fossa only",
      "Subdural space",
      "Epidural space"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/CT_scan_-_subarachnoid_hemorrhage.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CT_scan_-_subarachnoid_hemorrhage.jpg",
      "alt": "Medical reference image",
      "filename": "CT scan - subarachnoid hemorrhage.jpg",
      "author": "Dr. George Jallo",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Subarachnoid hemorrhage occupies the CSF-containing spaces around the brain.",
      "details": [
        "Acute blood can be hyperattenuating within cisterns, fissures or sulci on noncontrast CT.",
        "In spontaneous nontraumatic cases, an intracranial aneurysm is an important cause requiring urgent assessment."
      ],
      "whyOthers": [
        {
          "option": "Pituitary fossa only",
          "reason": "Pituitary apoplexy is a distinct cause of acute headache and sellar hemorrhage."
        },
        {
          "option": "Subdural space",
          "reason": "Subdural blood collects along the cerebral convexity or dural reflections."
        },
        {
          "option": "Epidural space",
          "reason": "Epidural blood forms an extra-axial collection outside the dura."
        }
      ],
      "ruleOut": [
        "Pituitary fossa only: Pituitary apoplexy is a distinct cause of acute headache and sellar hemorrhage.",
        "Subdural space: Subdural blood collects along the cerebral convexity or dural reflections.",
        "Epidural space: Epidural blood forms an extra-axial collection outside the dura."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0010",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900011",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Wrist trauma",
    "chapter": "Wrist trauma",
    "level": "Moderate",
    "prompt": "A patient falls on an outstretched hand. Inspect the distal radial fracture in the radiograph. Which direction of distal fragment angulation distinguishes the classic injury from a Smith fracture?",
    "options": [
      "Pure proximal without angulation",
      "Volar",
      "Dorsal",
      "Radial head dislocation"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Colles_fracture.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Colles_fracture.JPG",
      "alt": "Medical reference image",
      "filename": "Colles fracture.JPG",
      "author": "Ashish j29",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Colles fractures have dorsal angulation or displacement of the distal radial fragment.",
      "details": [
        "They typically occur after a fall on an extended wrist.",
        "The distal radioulnar joint and articular surface must also be assessed."
      ],
      "whyOthers": [
        {
          "option": "Pure proximal without angulation",
          "reason": "This is not the defining displacement of a Colles fracture."
        },
        {
          "option": "Volar",
          "reason": "Volar angulation is characteristic of a Smith fracture."
        },
        {
          "option": "Radial head dislocation",
          "reason": "This describes a separate elbow injury rather than distal radial angulation."
        }
      ],
      "ruleOut": [
        "Pure proximal without angulation: This is not the defining displacement of a Colles fracture.",
        "Volar: Volar angulation is characteristic of a Smith fracture.",
        "Radial head dislocation: This describes a separate elbow injury rather than distal radial angulation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0011",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900012",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Forearm trauma",
    "chapter": "Forearm trauma",
    "level": "Moderate",
    "prompt": "Inspect this injured forearm radiograph. What associated joint abnormality must be recognized to avoid treating the visible fracture in isolation?",
    "options": [
      "Dislocation of the radial head",
      "Distal radioulnar joint dislocation",
      "First carpometacarpal dislocation",
      "Glenohumeral dislocation"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Monteggia_Fracture.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monteggia_Fracture.jpg",
      "alt": "Medical reference image",
      "filename": "Monteggia Fracture.jpg",
      "author": "Jane Agnes",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The combination of ulnar fracture and radial head dislocation defines a Monteggia injury.",
      "details": [
        "A line along the radial shaft should intersect the capitellum in all elbow projections.",
        "Imaging the entire forearm including elbow and wrist is important when evaluating such injuries."
      ],
      "whyOthers": [
        {
          "option": "Distal radioulnar joint dislocation",
          "reason": "This is the associated joint injury in a Galeazzi fracture."
        },
        {
          "option": "First carpometacarpal dislocation",
          "reason": "This is associated with Bennett fracture-dislocation."
        },
        {
          "option": "Glenohumeral dislocation",
          "reason": "This involves the shoulder and is not the defining joint injury here."
        }
      ],
      "ruleOut": [
        "Distal radioulnar joint dislocation: This is the associated joint injury in a Galeazzi fracture.",
        "First carpometacarpal dislocation: This is associated with Bennett fracture-dislocation.",
        "Glenohumeral dislocation: This involves the shoulder and is not the defining joint injury here."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0012",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900013",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Forearm trauma",
    "chapter": "Forearm trauma",
    "level": "Hard",
    "prompt": "A forearm fracture is shown. Which articulation needs specific assessment for the injury pattern depicted?",
    "options": [
      "Proximal radioulnar joint",
      "Distal radioulnar joint",
      "Acromioclavicular joint",
      "First metacarpophalangeal joint"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Galeazzi_Fracture_of_Distal_Radius.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Galeazzi_Fracture_of_Distal_Radius.jpg",
      "alt": "Medical reference image",
      "filename": "Galeazzi Fracture of Distal Radius.jpg",
      "author": "Th. Zimmermann",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Galeazzi injury combines a radial shaft fracture with disruption of the distal radioulnar joint.",
      "details": [
        "Adults frequently require operative stabilization of the radius followed by evaluation of joint stability.",
        "Shortening of the radius or widening of the distal radioulnar joint may indicate instability."
      ],
      "whyOthers": [
        {
          "option": "Proximal radioulnar joint",
          "reason": "Radial head dislocation with ulnar fracture characterizes Monteggia injury."
        },
        {
          "option": "Acromioclavicular joint",
          "reason": "This joint is at the shoulder, not the forearm."
        },
        {
          "option": "First metacarpophalangeal joint",
          "reason": "This articulation is unrelated to the defining associated injury."
        }
      ],
      "ruleOut": [
        "Proximal radioulnar joint: Radial head dislocation with ulnar fracture characterizes Monteggia injury.",
        "Acromioclavicular joint: This joint is at the shoulder, not the forearm.",
        "First metacarpophalangeal joint: This articulation is unrelated to the defining associated injury."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0013",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900014",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Hand trauma",
    "chapter": "Hand trauma",
    "level": "Moderate",
    "prompt": "A patient sustains an axial load through the thumb. Review the radiograph. Which articular surface is involved in this fracture-dislocation?",
    "options": [
      "Base of first metacarpal at the carpometacarpal joint",
      "Distal radius",
      "Head of first metacarpal",
      "Base of fifth metacarpal"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Bennett-Faktur_seitlich.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bennett-Faktur_seitlich.jpg",
      "alt": "Medical reference image",
      "filename": "Bennett-Faktur seitlich.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A Bennett fracture is an intra-articular fracture-dislocation of the thumb metacarpal base.",
      "details": [
        "The volar-ulnar fragment remains relatively tethered by the anterior oblique ligament.",
        "A comminuted intra-articular fracture of the same metacarpal base is classically termed a Rolando fracture."
      ],
      "whyOthers": [
        {
          "option": "Distal radius",
          "reason": "Distal radial fractures do not define a Bennett injury."
        },
        {
          "option": "Head of first metacarpal",
          "reason": "This is at the metacarpophalangeal joint rather than the thumb base."
        },
        {
          "option": "Base of fifth metacarpal",
          "reason": "This is on the ulnar side of the hand, not the thumb."
        }
      ],
      "ruleOut": [
        "Distal radius: Distal radial fractures do not define a Bennett injury.",
        "Head of first metacarpal: This is at the metacarpophalangeal joint rather than the thumb base.",
        "Base of fifth metacarpal: This is on the ulnar side of the hand, not the thumb."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0014",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900015",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Hip trauma",
    "chapter": "Hip trauma",
    "level": "Moderate",
    "prompt": "An older adult falls and the proximal femur injury shown is detected. Which anatomic classification is most appropriate for this fracture?",
    "options": [
      "Intracapsular subcapital fracture",
      "Acetabular roof fracture",
      "Isolated femoral head fracture",
      "Extracapsular trochanteric fracture"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/X-ray_of_a_comminuted_hip_fracture.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_a_comminuted_hip_fracture.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of a comminuted hip fracture.jpg",
      "author": "Rohan R. Memon, Drashtant Patel and Nishant Juva",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The source radiograph depicts a comminuted fracture in the trochanteric region, outside the hip capsule.",
      "details": [
        "Intertrochanteric fractures are distinct from intracapsular femoral neck fractures.",
        "The degree of comminution and medial or lateral cortical support influence mechanical stability."
      ],
      "whyOthers": [
        {
          "option": "Intracapsular subcapital fracture",
          "reason": "Subcapital fractures occur immediately below the femoral head."
        },
        {
          "option": "Acetabular roof fracture",
          "reason": "This involves the pelvic socket rather than the proximal femur."
        },
        {
          "option": "Isolated femoral head fracture",
          "reason": "This is an articular injury of the head, frequently associated with hip dislocation."
        }
      ],
      "ruleOut": [
        "Intracapsular subcapital fracture: Subcapital fractures occur immediately below the femoral head.",
        "Acetabular roof fracture: This involves the pelvic socket rather than the proximal femur.",
        "Isolated femoral head fracture: This is an articular injury of the head, frequently associated with hip dislocation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0015",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900016",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Acute abdomen",
    "chapter": "Acute abdomen",
    "level": "Hard",
    "prompt": "A patient has sudden abdominal pain and peritoneal signs. Inspect this upright radiograph. What finding should prompt urgent investigation for a perforated hollow viscus?",
    "options": [
      "Free intraperitoneal gas beneath the diaphragm",
      "Portal venous gas only",
      "Pleural fluid at the lung base",
      "Air limited to the stomach lumen"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Pneumoperitoneum_chest_X-ray.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumoperitoneum_chest_X-ray.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumoperitoneum chest X-ray.jpg",
      "author": "Bill Rhodes",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Subdiaphragmatic free air in the appropriate acute clinical context indicates pneumoperitoneum.",
      "details": [
        "Recent abdominal surgery or procedures can also cause free gas, so clinical history is essential.",
        "CT can help identify a perforation site and associated complications when the patient is stable."
      ],
      "whyOthers": [
        {
          "option": "Portal venous gas only",
          "reason": "Portal venous gas is intrahepatic and has a different radiographic distribution."
        },
        {
          "option": "Pleural fluid at the lung base",
          "reason": "This produces a dependent opacity rather than free subdiaphragmatic gas."
        },
        {
          "option": "Air limited to the stomach lumen",
          "reason": "A normal gastric bubble is intraluminal and does not establish free intraperitoneal gas."
        }
      ],
      "ruleOut": [
        "Portal venous gas only: Portal venous gas is intrahepatic and has a different radiographic distribution.",
        "Pleural fluid at the lung base: This produces a dependent opacity rather than free subdiaphragmatic gas.",
        "Air limited to the stomach lumen: A normal gastric bubble is intraluminal and does not establish free intraperitoneal gas."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0016",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900017",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Bowel obstruction",
    "chapter": "Bowel obstruction",
    "level": "Moderate",
    "prompt": "A patient has vomiting, distension and obstipation. Review the upright abdominal radiograph. Which additional CT finding most strongly supports a mechanical cause rather than a diffuse adynamic ileus?",
    "options": [
      "Discrete transition from dilated to collapsed bowel",
      "Diffuse gas throughout small bowel and colon without focal caliber change",
      "Normal caliber of all bowel loops",
      "Uniform dilation without a transition point"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Upright_abdominal_X-ray_demonstrating_a_bowel_obstruction.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upright_abdominal_X-ray_demonstrating_a_bowel_obstruction.jpg",
      "alt": "Medical reference image",
      "filename": "Upright abdominal X-ray demonstrating a bowel obstruction.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A transition point links proximal dilation with distal decompression in mechanical obstruction.",
      "details": [
        "Air-fluid levels are not independently specific for mechanical obstruction.",
        "CT assessment for closed-loop configuration and impaired enhancement is important when ischemia is suspected."
      ],
      "whyOthers": [
        {
          "option": "Diffuse gas throughout small bowel and colon without focal caliber change",
          "reason": "This pattern favors a nonmechanical motility disorder."
        },
        {
          "option": "Normal caliber of all bowel loops",
          "reason": "This does not establish mechanical obstruction."
        },
        {
          "option": "Uniform dilation without a transition point",
          "reason": "This is more compatible with generalized ileus."
        }
      ],
      "ruleOut": [
        "Diffuse gas throughout small bowel and colon without focal caliber change: This pattern favors a nonmechanical motility disorder.",
        "Normal caliber of all bowel loops: This does not establish mechanical obstruction.",
        "Uniform dilation without a transition point: This is more compatible with generalized ileus."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0017",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900018",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Large bowel obstruction",
    "chapter": "Large bowel obstruction",
    "level": "Moderate",
    "prompt": "An elderly patient with longstanding constipation has abdominal distension and this radiograph. What mechanism explains the characteristic dilated colonic loop?",
    "options": [
      "External compression of the duodenum by the superior mesenteric artery",
      "Functional absence of ganglion cells throughout the sigmoid only",
      "Twisting of the sigmoid colon around its mesenteric axis",
      "Telescoping of terminal ileum into colon"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Sigmoidvolvulus.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigmoidvolvulus.jpg",
      "alt": "Medical reference image",
      "filename": "Sigmoidvolvulus.jpg",
      "author": "Mont4nha",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Sigmoid volvulus is caused by rotation of a redundant sigmoid loop on its mesentery.",
      "details": [
        "The classic radiographic coffee-bean configuration reflects the opposed walls of the distended loop.",
        "Vascular compromise or perforation changes management and requires urgent surgical evaluation."
      ],
      "whyOthers": [
        {
          "option": "External compression of the duodenum by the superior mesenteric artery",
          "reason": "This produces proximal duodenal obstruction, not a dilated sigmoid loop."
        },
        {
          "option": "Functional absence of ganglion cells throughout the sigmoid only",
          "reason": "Hirschsprung disease causes distal functional obstruction rather than acute mesenteric twisting."
        },
        {
          "option": "Telescoping of terminal ileum into colon",
          "reason": "This describes ileocolic intussusception."
        }
      ],
      "ruleOut": [
        "External compression of the duodenum by the superior mesenteric artery: This produces proximal duodenal obstruction, not a dilated sigmoid loop.",
        "Functional absence of ganglion cells throughout the sigmoid only: Hirschsprung disease causes distal functional obstruction rather than acute mesenteric twisting.",
        "Telescoping of terminal ileum into colon: This describes ileocolic intussusception."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0018",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900019",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial trauma",
    "chapter": "Intracranial trauma",
    "level": "Hard",
    "prompt": "Following traumatic brain injury, inspect the extra-axial collection. Which dural attachment explains why its classic contour is limited at cranial sutures?",
    "options": [
      "Choroid plexus attachment to ventricles",
      "Pial attachment to cortical surface",
      "Attachment of arachnoid to cerebral gyri",
      "Firm attachment of periosteal dura at sutures"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Traumatic_acute_epidual_hematoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Traumatic_acute_epidual_hematoma.jpg",
      "alt": "Medical reference image",
      "filename": "Traumatic acute epidual hematoma.jpg",
      "author": "Jpogi",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The periosteal dura adheres firmly at sutures, restricting typical epidural spread.",
      "details": [
        "A fracture crossing a venous sinus can produce a venous epidural hematoma rather than the usual arterial type.",
        "Mass effect and neurological status are clinically important beyond the compartment label."
      ],
      "whyOthers": [
        {
          "option": "Choroid plexus attachment to ventricles",
          "reason": "This is unrelated to extra-axial spread."
        },
        {
          "option": "Pial attachment to cortical surface",
          "reason": "Pia follows gyri and sulci rather than skull sutures."
        },
        {
          "option": "Attachment of arachnoid to cerebral gyri",
          "reason": "The arachnoid bridges sulci and does not explain suture-limited epidural blood."
        }
      ],
      "ruleOut": [
        "Choroid plexus attachment to ventricles: This is unrelated to extra-axial spread.",
        "Pial attachment to cortical surface: Pia follows gyri and sulci rather than skull sutures.",
        "Attachment of arachnoid to cerebral gyri: The arachnoid bridges sulci and does not explain suture-limited epidural blood."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0019",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900020",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Pleural disease",
    "chapter": "Pleural disease",
    "level": "Moderate",
    "prompt": "The radiograph shows a substantial pleural collection. If an additional study is required to determine whether the collection is freely mobile or septated and to identify a safe sampling window, which is preferred?",
    "options": [
      "Routine ECG",
      "Plain abdominal radiograph",
      "Thoracic ultrasound",
      "Noncontrast CT of the head"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Effusionhalf.PNG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Effusionhalf.PNG",
      "alt": "Medical reference image",
      "filename": "Effusionhalf.PNG",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Ultrasound directly assesses pleural fluid, septations and a suitable procedural window.",
      "details": [
        "It can detect smaller fluid collections than routine upright chest radiographs.",
        "Procedural decisions depend on clinical indication and should be made by trained clinicians using appropriate safety protocols."
      ],
      "whyOthers": [
        {
          "option": "Routine ECG",
          "reason": "An ECG evaluates cardiac electrical activity, not the pleural compartment."
        },
        {
          "option": "Plain abdominal radiograph",
          "reason": "This does not adequately characterize pleural fluid septations."
        },
        {
          "option": "Noncontrast CT of the head",
          "reason": "This cannot assess thoracic pleural fluid."
        }
      ],
      "ruleOut": [
        "Routine ECG: An ECG evaluates cardiac electrical activity, not the pleural compartment.",
        "Plain abdominal radiograph: This does not adequately characterize pleural fluid septations.",
        "Noncontrast CT of the head: This cannot assess thoracic pleural fluid."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0020",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900021",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Air-space disease",
    "chapter": "Air-space disease",
    "level": "Hard",
    "prompt": "Review this chest radiograph. What is the dominant radiographic pattern in the involved lung region?",
    "options": [
      "Alveolar consolidation",
      "Pulmonary cavitation",
      "Miliary nodularity",
      "Free pleural air"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/X-ray_of_lobar_pneumonia.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_lobar_pneumonia.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of lobar pneumonia.jpg",
      "author": "Mikael Häggström, MD",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The film shows focal air-space opacity, i.e., alveolar consolidation.",
      "details": [
        "Air-space consolidation appears as homogeneous increased opacity that may contain air bronchograms.",
        "This differs from cavitation, miliary spread or pleural abnormalities, which have distinct radiographic appearances."
      ],
      "whyOthers": [
        {
          "option": "Pulmonary cavitation",
          "reason": "Cavitation would show a lucent center within an opacity."
        },
        {
          "option": "Miliary nodularity",
          "reason": "Miliary nodules are numerous tiny diffuse nodules, not a focal lobar opacity."
        },
        {
          "option": "Free pleural air",
          "reason": "Pleural air causes a peripheral lucent pneumothorax, not parenchymal white-out."
        }
      ],
      "ruleOut": [
        "Pulmonary cavitation: Cavitation would show a lucent center within an opacity.",
        "Miliary nodularity: Miliary nodules are numerous tiny diffuse nodules, not a focal lobar opacity.",
        "Free pleural air: Pleural air causes a peripheral lucent pneumothorax, not parenchymal white-out."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0021",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900022",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Air-space disease",
    "chapter": "Air-space disease",
    "level": "Hard",
    "prompt": "Given the location of the opacity on this chest radiograph, which normal interface is most likely to be obscured?",
    "options": [
      "Aortic knuckle",
      "Right heart border",
      "Left hemidiaphragm",
      "Tracheal air column"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/51/X-ray_of_lobar_pneumonia.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_lobar_pneumonia.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of lobar pneumonia.jpg",
      "author": "Mikael Häggström, MD",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Right middle lobe disease characteristically silhouettes the right heart border.",
      "details": [
        "The silhouette sign helps localize consolidation to the lobe that lies in direct contact with an obscured normal border.",
        "Loss of the right heart border is a classic clue to right middle lobe involvement."
      ],
      "whyOthers": [
        {
          "option": "Aortic knuckle",
          "reason": "An aortic knuckle silhouette loss suggests adjacent left upper lobe disease."
        },
        {
          "option": "Left hemidiaphragm",
          "reason": "Left hemidiaphragm loss localizes more to left lower lobe disease."
        },
        {
          "option": "Tracheal air column",
          "reason": "The tracheal air column is not the key localizing interface in this pattern."
        }
      ],
      "ruleOut": [
        "Aortic knuckle: An aortic knuckle silhouette loss suggests adjacent left upper lobe disease.",
        "Left hemidiaphragm: Left hemidiaphragm loss localizes more to left lower lobe disease.",
        "Tracheal air column: The tracheal air column is not the key localizing interface in this pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0022",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900023",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Air-space disease",
    "chapter": "Air-space disease",
    "level": "Moderate",
    "prompt": "Which lobe is involved by the consolidation in this frontal chest radiograph?",
    "options": [
      "Right middle lobe",
      "Left upper lobe lingula",
      "Right lower lobe",
      "Left lower lobe"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Pneumnia1.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumnia1.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumnia1.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The opacity is in the lingular segment of the left upper lobe.",
      "details": [
        "Lingular consolidation commonly obscures the left cardiac border on the frontal radiograph.",
        "Although adjacent to the heart, the lingula anatomically belongs to the left upper lobe."
      ],
      "whyOthers": [
        {
          "option": "Right middle lobe",
          "reason": "Right middle lobe disease would obscure the right, not left, heart border."
        },
        {
          "option": "Right lower lobe",
          "reason": "Right lower lobe disease typically affects the right hemidiaphragm silhouette."
        },
        {
          "option": "Left lower lobe",
          "reason": "Left lower lobe disease is more posterior/inferior and less classically silhouettes the left heart border."
        }
      ],
      "ruleOut": [
        "Right middle lobe: Right middle lobe disease would obscure the right, not left, heart border.",
        "Right lower lobe: Right lower lobe disease typically affects the right hemidiaphragm silhouette.",
        "Left lower lobe: Left lower lobe disease is more posterior/inferior and less classically silhouettes the left heart border."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0023",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900024",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Air-space disease",
    "chapter": "Air-space disease",
    "level": "Moderate",
    "prompt": "Which radiographic principle is most helpful for localizing the pneumonia in this image?",
    "options": [
      "Deep sulcus sign",
      "Silhouette sign",
      "Westermark sign",
      "Rigler sign"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/ba/Pneumnia1.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumnia1.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumnia1.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The silhouette sign localizes an opacity by loss of an adjacent normal border.",
      "details": [
        "When two structures of the same radiographic density touch, their border disappears on plain radiographs.",
        "In this film the left heart border is obscured, helping localize the consolidation to the lingula."
      ],
      "whyOthers": [
        {
          "option": "Deep sulcus sign",
          "reason": "Deep sulcus sign suggests pneumothorax on a supine radiograph."
        },
        {
          "option": "Westermark sign",
          "reason": "Westermark sign refers to regional oligemia in pulmonary embolism."
        },
        {
          "option": "Rigler sign",
          "reason": "Rigler sign indicates free intraperitoneal gas outlining both sides of bowel wall."
        }
      ],
      "ruleOut": [
        "Deep sulcus sign: Deep sulcus sign suggests pneumothorax on a supine radiograph.",
        "Westermark sign: Westermark sign refers to regional oligemia in pulmonary embolism.",
        "Rigler sign: Rigler sign indicates free intraperitoneal gas outlining both sides of bowel wall."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0024",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900025",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Pleural disease",
    "chapter": "Pleural disease",
    "level": "Moderate",
    "prompt": "Which side contains the pleural fluid collection on this upright chest radiograph?",
    "options": [
      "Right",
      "Left",
      "Bilateral",
      "No pleural fluid is present"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Effusionhalf.PNG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Effusionhalf.PNG",
      "alt": "Medical reference image",
      "filename": "Effusionhalf.PNG",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The large pleural effusion is on the left side.",
      "details": [
        "The hemithorax with the dependent meniscus-like opacity corresponds to the left pleural space.",
        "Side identification is essential before thoracic procedures or differential diagnosis."
      ],
      "whyOthers": [
        {
          "option": "Right",
          "reason": "The opacity is not on the right."
        },
        {
          "option": "Bilateral",
          "reason": "Although bilateral effusions can occur, this image demonstrates a dominant left-sided collection."
        },
        {
          "option": "No pleural fluid is present",
          "reason": "A pleural effusion is clearly present."
        }
      ],
      "ruleOut": [
        "Right: The opacity is not on the right.",
        "Bilateral: Although bilateral effusions can occur, this image demonstrates a dominant left-sided collection.",
        "No pleural fluid is present: A pleural effusion is clearly present."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0025",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900026",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Pleural disease",
    "chapter": "Pleural disease",
    "level": "Hard",
    "prompt": "Before drainage, which direct radiographic sign establishes the diagnosis seen on the initial film?",
    "options": [
      "Visceral pleural line with absent peripheral lung markings",
      "Air bronchograms within a dense opacity",
      "Water-bottle cardiac silhouette",
      "Blunting of both costophrenic angles"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Chest_X-ray_of_pneumothorax.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_of_pneumothorax.png",
      "alt": "Medical reference image",
      "filename": "Chest X-ray of pneumothorax.png",
      "author": "Alex Bonilla, Alexander J. Blair, Suliman M. Alamro, Rebecca A. Ward, Michael B. Feldman, Richard A. Dutko, Theodora K. Karagounis, Adam L. Johnson, Erik E. Folch & Jatin M. Vyas",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A pneumothorax is identified by a visceral pleural line with no lung markings peripheral to it.",
      "details": [
        "Pleural air separates the visceral pleura from the chest wall, making the lung edge visible.",
        "The peripheral lucent zone lacks pulmonary vascular markings because it contains air in the pleural space."
      ],
      "whyOthers": [
        {
          "option": "Air bronchograms within a dense opacity",
          "reason": "Air bronchograms imply alveolar filling, not pleural air."
        },
        {
          "option": "Water-bottle cardiac silhouette",
          "reason": "A water-bottle heart suggests pericardial effusion."
        },
        {
          "option": "Blunting of both costophrenic angles",
          "reason": "Costophrenic blunting suggests pleural fluid, not pleural air."
        }
      ],
      "ruleOut": [
        "Air bronchograms within a dense opacity: Air bronchograms imply alveolar filling, not pleural air.",
        "Water-bottle cardiac silhouette: A water-bottle heart suggests pericardial effusion.",
        "Blunting of both costophrenic angles: Costophrenic blunting suggests pleural fluid, not pleural air."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0027",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900027",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Pleural disease",
    "chapter": "Pleural disease",
    "level": "Hard",
    "prompt": "If the pleural air collection seen here were accompanied by severe hypotension and marked contralateral mediastinal shift, which diagnosis would be most likely?",
    "options": [
      "Simple pleural effusion",
      "Tension pneumothorax",
      "Pulmonary edema",
      "Massive atelectasis"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Chest_X-ray_of_pneumothorax.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chest_X-ray_of_pneumothorax.png",
      "alt": "Medical reference image",
      "filename": "Chest X-ray of pneumothorax.png",
      "author": "Alex Bonilla, Alexander J. Blair, Suliman M. Alamro, Rebecca A. Ward, Michael B. Feldman, Richard A. Dutko, Theodora K. Karagounis, Adam L. Johnson, Erik E. Folch & Jatin M. Vyas",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A pneumothorax causing hemodynamic compromise and mediastinal shift is a tension pneumothorax.",
      "details": [
        "Tension physiology occurs when intrapleural pressure progressively rises and impedes venous return.",
        "This is a clinical emergency that must be recognized rapidly."
      ],
      "whyOthers": [
        {
          "option": "Simple pleural effusion",
          "reason": "Pleural effusion can shift the mediastinum but does not produce the classic pleural air findings."
        },
        {
          "option": "Pulmonary edema",
          "reason": "Pulmonary edema causes diffuse air-space opacity rather than pleural free air."
        },
        {
          "option": "Massive atelectasis",
          "reason": "Massive atelectasis usually pulls the mediastinum toward the affected side."
        }
      ],
      "ruleOut": [
        "Simple pleural effusion: Pleural effusion can shift the mediastinum but does not produce the classic pleural air findings.",
        "Pulmonary edema: Pulmonary edema causes diffuse air-space opacity rather than pleural free air.",
        "Massive atelectasis: Massive atelectasis usually pulls the mediastinum toward the affected side."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0028",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900028",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Thoracic CT",
    "chapter": "Thoracic CT",
    "level": "Moderate",
    "prompt": "On this axial CT, the abnormal low-attenuation collection lies in which compartment?",
    "options": [
      "Pericardial sac",
      "Pleural space",
      "Mediastinum",
      "Pulmonary artery"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pneumothorax.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumothorax.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumothorax.jpg",
      "author": "Clinical Cases",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The abnormal collection is pleural air, so it lies in the pleural space.",
      "details": [
        "Pleural air appears peripheral to the collapsed lung and internal to the chest wall.",
        "Understanding the compartment helps distinguish pneumothorax from emphysematous bullae or mediastinal air."
      ],
      "whyOthers": [
        {
          "option": "Pericardial sac",
          "reason": "Pericardial air would surround the heart rather than lie peripherally."
        },
        {
          "option": "Mediastinum",
          "reason": "Mediastinal air tracks centrally around mediastinal structures."
        },
        {
          "option": "Pulmonary artery",
          "reason": "The pulmonary artery is an intravascular structure, not a cavity containing pleural air."
        }
      ],
      "ruleOut": [
        "Pericardial sac: Pericardial air would surround the heart rather than lie peripherally.",
        "Mediastinum: Mediastinal air tracks centrally around mediastinal structures.",
        "Pulmonary artery: The pulmonary artery is an intravascular structure, not a cavity containing pleural air."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0029",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900029",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Thoracic CT",
    "chapter": "Thoracic CT",
    "level": "Moderate",
    "prompt": "In standard radiological display of this axial CT, the left side of the image corresponds to which side of the patient?",
    "options": [
      "Patient’s left",
      "Patient’s right",
      "Posterior only",
      "Cannot be determined"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Pneumothorax.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumothorax.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumothorax.jpg",
      "author": "Clinical Cases",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Axial CT is viewed as if looking up from the patient’s feet, so the image left is the patient’s right.",
      "details": [
        "Correct orientation is crucial for side localization in cross-sectional imaging.",
        "This convention applies broadly across axial CT and MRI interpretation."
      ],
      "whyOthers": [
        {
          "option": "Patient’s left",
          "reason": "The image left is not the patient’s left in standard axial orientation."
        },
        {
          "option": "Posterior only",
          "reason": "Posterior anatomy occupies the bottom of the image, not the entire left side."
        },
        {
          "option": "Cannot be determined",
          "reason": "The convention does determine laterality."
        }
      ],
      "ruleOut": [
        "Patient’s left: The image left is not the patient’s left in standard axial orientation.",
        "Posterior only: Posterior anatomy occupies the bottom of the image, not the entire left side.",
        "Cannot be determined: The convention does determine laterality."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0030",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900030",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Diffuse lung opacities",
    "chapter": "Diffuse lung opacities",
    "level": "Moderate",
    "prompt": "Which descriptive term best summarizes the pulmonary opacities on this chest radiograph?",
    "options": [
      "Diffuse bilateral air-space opacification",
      "Isolated unilateral apical cavitation",
      "Miliary micronodularity",
      "Hyperinflation with flattened diaphragms"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/ARDS_X-Ray.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ARDS_X-Ray.jpg",
      "alt": "Medical reference image",
      "filename": "ARDS X-Ray.jpg",
      "author": "Samir",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "ARDS classically produces diffuse bilateral air-space opacification.",
      "details": [
        "The pattern reflects widespread alveolar flooding from increased permeability rather than focal infection alone.",
        "The radiographic appearance helps place the abnormality within the acute lung injury spectrum."
      ],
      "whyOthers": [
        {
          "option": "Isolated unilateral apical cavitation",
          "reason": "There is no isolated cavitary apical lesion here."
        },
        {
          "option": "Miliary micronodularity",
          "reason": "Miliary disease shows innumerable tiny nodules rather than confluent fluffy opacities."
        },
        {
          "option": "Hyperinflation with flattened diaphragms",
          "reason": "Hyperinflation is the opposite pattern and suggests obstructive lung disease."
        }
      ],
      "ruleOut": [
        "Isolated unilateral apical cavitation: There is no isolated cavitary apical lesion here.",
        "Miliary micronodularity: Miliary disease shows innumerable tiny nodules rather than confluent fluffy opacities.",
        "Hyperinflation with flattened diaphragms: Hyperinflation is the opposite pattern and suggests obstructive lung disease."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0031",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900031",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Diffuse lung opacities",
    "chapter": "Diffuse lung opacities",
    "level": "Moderate",
    "prompt": "Which additional radiographic feature would favor noncardiogenic edema such as ARDS over hydrostatic cardiogenic pulmonary edema?",
    "options": [
      "Marked cardiomegaly with large bilateral effusions",
      "Normal-sized heart with diffuse opacities",
      "Kerley B lines only",
      "Isolated right pleural effusion"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/ARDS_X-Ray.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ARDS_X-Ray.jpg",
      "alt": "Medical reference image",
      "filename": "ARDS X-Ray.jpg",
      "author": "Samir",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A normal or only mildly enlarged heart with diffuse edema pattern favors ARDS over cardiogenic edema.",
      "details": [
        "Cardiogenic edema more often coexists with cardiomegaly and pleural effusions.",
        "Imaging must still be interpreted with clinical and hemodynamic context."
      ],
      "whyOthers": [
        {
          "option": "Marked cardiomegaly with large bilateral effusions",
          "reason": "Marked cardiomegaly points more toward cardiogenic edema."
        },
        {
          "option": "Kerley B lines only",
          "reason": "Kerley B lines alone reflect interstitial edema and are not the classic ARDS clue."
        },
        {
          "option": "Isolated right pleural effusion",
          "reason": "An isolated pleural effusion does not explain diffuse bilateral air-space disease."
        }
      ],
      "ruleOut": [
        "Marked cardiomegaly with large bilateral effusions: Marked cardiomegaly points more toward cardiogenic edema.",
        "Kerley B lines only: Kerley B lines alone reflect interstitial edema and are not the classic ARDS clue.",
        "Isolated right pleural effusion: An isolated pleural effusion does not explain diffuse bilateral air-space disease."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0032",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900032",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Opportunistic infections",
    "chapter": "Opportunistic infections",
    "level": "Hard",
    "prompt": "What is the predominant chest radiographic pattern in this HIV-associated pneumonia?",
    "options": [
      "Diffuse bilateral interstitial/perihilar opacities",
      "Solitary thick-walled upper-lobe cavity",
      "Lobar collapse only",
      "Massive unilateral pleural effusion"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/PCP_CAP_CXR.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:PCP_CAP_CXR.JPG",
      "alt": "Medical reference image",
      "filename": "PCP CAP CXR.JPG",
      "author": "Samir धर्म",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Pneumocystis pneumonia often shows diffuse bilateral interstitial or perihilar opacities.",
      "details": [
        "The radiograph may appear bilateral and symmetric, sometimes with a ground-glass correlate on CT.",
        "The clinical setting of advanced immunosuppression is a major clue."
      ],
      "whyOthers": [
        {
          "option": "Solitary thick-walled upper-lobe cavity",
          "reason": "A solitary thick-walled cavity would suggest a different process such as tuberculosis or abscess."
        },
        {
          "option": "Lobar collapse only",
          "reason": "Lobar collapse alone is not the classic PCP pattern."
        },
        {
          "option": "Massive unilateral pleural effusion",
          "reason": "A unilateral pleural effusion is uncommon as the dominant imaging finding in PCP."
        }
      ],
      "ruleOut": [
        "Solitary thick-walled upper-lobe cavity: A solitary thick-walled cavity would suggest a different process such as tuberculosis or abscess.",
        "Lobar collapse only: Lobar collapse alone is not the classic PCP pattern.",
        "Massive unilateral pleural effusion: A unilateral pleural effusion is uncommon as the dominant imaging finding in PCP."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0033",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900033",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest & CVS Imaging",
    "subtopic": "Opportunistic infections",
    "chapter": "Opportunistic infections",
    "level": "Hard",
    "prompt": "If CT were obtained for this patient, which additional pattern would most strongly support the same diagnosis?",
    "options": [
      "Diffuse ground-glass opacities",
      "Eggshell calcified nodes",
      "Tree-in-bud nodules confined to one lobe",
      "Large cavitary mass"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d1/PCP_CAP_CXR.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:PCP_CAP_CXR.JPG",
      "alt": "Medical reference image",
      "filename": "PCP CAP CXR.JPG",
      "author": "Samir धर्म",
      "license": "Public domain",
      "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "PCP commonly shows diffuse ground-glass opacities on CT.",
      "details": [
        "CT is more sensitive than radiography for early or subtle PCP.",
        "Ground-glass change reflects partial air-space filling and interstitial involvement."
      ],
      "whyOthers": [
        {
          "option": "Eggshell calcified nodes",
          "reason": "Eggshell node calcification suggests healed granulomatous disease or pneumoconiosis."
        },
        {
          "option": "Tree-in-bud nodules confined to one lobe",
          "reason": "Tree-in-bud nodules suggest endobronchial spread of infection, not classic PCP."
        },
        {
          "option": "Large cavitary mass",
          "reason": "A cavitary mass would prompt a different differential diagnosis."
        }
      ],
      "ruleOut": [
        "Eggshell calcified nodes: Eggshell node calcification suggests healed granulomatous disease or pneumoconiosis.",
        "Tree-in-bud nodules confined to one lobe: Tree-in-bud nodules suggest endobronchial spread of infection, not classic PCP.",
        "Large cavitary mass: A cavitary mass would prompt a different differential diagnosis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0034",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900034",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial trauma",
    "chapter": "Intracranial trauma",
    "level": "Moderate",
    "prompt": "How would you best describe the shape of the extra-axial collection on this CT?",
    "options": [
      "Crescentic",
      "Biconvex (lentiform)",
      "Ring enhancing",
      "Intraventricular"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/Traumatic_acute_epidual_hematoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Traumatic_acute_epidual_hematoma.jpg",
      "alt": "Medical reference image",
      "filename": "Traumatic acute epidual hematoma.jpg",
      "author": "Jpogi",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Epidural hematoma typically appears biconvex or lentiform on CT.",
      "details": [
        "The lens-shaped contour reflects blood dissecting between the inner skull and dura.",
        "This morphology helps distinguish epidural from subdural hemorrhage."
      ],
      "whyOthers": [
        {
          "option": "Crescentic",
          "reason": "Crescentic collections are more typical of subdural hematoma."
        },
        {
          "option": "Ring enhancing",
          "reason": "Ring enhancement is a post-contrast descriptor for lesions such as abscesses."
        },
        {
          "option": "Intraventricular",
          "reason": "The lesion is extra-axial, not intraventricular."
        }
      ],
      "ruleOut": [
        "Crescentic: Crescentic collections are more typical of subdural hematoma.",
        "Ring enhancing: Ring enhancement is a post-contrast descriptor for lesions such as abscesses.",
        "Intraventricular: The lesion is extra-axial, not intraventricular."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0035",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900035",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial trauma",
    "chapter": "Intracranial trauma",
    "level": "Moderate",
    "prompt": "Which term best describes the contour of the extra-axial collection in this CT image?",
    "options": [
      "Biconvex",
      "Crescentic",
      "Round intraparenchymal",
      "Linear calcific"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Ct-scan_of_the_brain_with_an_subdural_hematoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ct-scan_of_the_brain_with_an_subdural_hematoma.jpg",
      "alt": "Medical reference image",
      "filename": "Ct-scan of the brain with an subdural hematoma.jpg",
      "author": "Lucien Monfils",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Subdural hematoma characteristically forms a crescentic extra-axial collection.",
      "details": [
        "The collection spreads along the cerebral convexity between dura and arachnoid.",
        "Its crescentic shape helps differentiate it from an epidural hematoma."
      ],
      "whyOthers": [
        {
          "option": "Biconvex",
          "reason": "Biconvex shape suggests epidural hematoma."
        },
        {
          "option": "Round intraparenchymal",
          "reason": "This is not a round intraparenchymal hematoma."
        },
        {
          "option": "Linear calcific",
          "reason": "The lesion is acute blood, not calcification."
        }
      ],
      "ruleOut": [
        "Biconvex: Biconvex shape suggests epidural hematoma.",
        "Round intraparenchymal: This is not a round intraparenchymal hematoma.",
        "Linear calcific: The lesion is acute blood, not calcification."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0037",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900036",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial trauma",
    "chapter": "Intracranial trauma",
    "level": "Moderate",
    "prompt": "Which vascular injury classically underlies this type of hemorrhage after trauma?",
    "options": [
      "Middle meningeal artery rupture",
      "Bridging vein tear",
      "Berry aneurysm rupture",
      "Lenticulostriate hypertensive bleed"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/57/Ct-scan_of_the_brain_with_an_subdural_hematoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ct-scan_of_the_brain_with_an_subdural_hematoma.jpg",
      "alt": "Medical reference image",
      "filename": "Ct-scan of the brain with an subdural hematoma.jpg",
      "author": "Lucien Monfils",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Subdural hematoma classically results from tearing of bridging veins.",
      "details": [
        "These veins traverse from the cortical surface to dural sinuses and are vulnerable to acceleration–deceleration injury.",
        "The mechanism explains why elderly and alcoholic patients are at higher risk."
      ],
      "whyOthers": [
        {
          "option": "Middle meningeal artery rupture",
          "reason": "Middle meningeal artery rupture is classically epidural."
        },
        {
          "option": "Berry aneurysm rupture",
          "reason": "Berry aneurysm rupture produces subarachnoid hemorrhage."
        },
        {
          "option": "Lenticulostriate hypertensive bleed",
          "reason": "Hypertensive bleeds are usually intraparenchymal."
        }
      ],
      "ruleOut": [
        "Middle meningeal artery rupture: Middle meningeal artery rupture is classically epidural.",
        "Berry aneurysm rupture: Berry aneurysm rupture produces subarachnoid hemorrhage.",
        "Lenticulostriate hypertensive bleed: Hypertensive bleeds are usually intraparenchymal."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0038",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900037",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial hemorrhage",
    "chapter": "Intracranial hemorrhage",
    "level": "Hard",
    "prompt": "Where are the hyperdensities in this CT most characteristically seen in subarachnoid hemorrhage?",
    "options": [
      "Basal cisterns and cortical sulci",
      "Pleural cavities",
      "Subdural space only",
      "Within the frontal sinus"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/CT_scan_-_subarachnoid_hemorrhage.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CT_scan_-_subarachnoid_hemorrhage.jpg",
      "alt": "Medical reference image",
      "filename": "CT scan - subarachnoid hemorrhage.jpg",
      "author": "Dr. George Jallo",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Acute subarachnoid blood is classically seen in the basal cisterns and cortical sulci.",
      "details": [
        "This distribution reflects bleeding into the CSF-containing subarachnoid space.",
        "Recognition is critical in patients presenting with thunderclap headache."
      ],
      "whyOthers": [
        {
          "option": "Pleural cavities",
          "reason": "Pleural cavities are thoracic, not intracranial spaces."
        },
        {
          "option": "Subdural space only",
          "reason": "Subdural blood occupies a different compartment."
        },
        {
          "option": "Within the frontal sinus",
          "reason": "The frontal sinus is extracranial and not the relevant compartment."
        }
      ],
      "ruleOut": [
        "Pleural cavities: Pleural cavities are thoracic, not intracranial spaces.",
        "Subdural space only: Subdural blood occupies a different compartment.",
        "Within the frontal sinus: The frontal sinus is extracranial and not the relevant compartment."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0039",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900038",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroimaging",
    "subtopic": "Intracranial hemorrhage",
    "chapter": "Intracranial hemorrhage",
    "level": "Hard",
    "prompt": "Which vascular lesion must be excluded urgently when this CT pattern is seen in a nontraumatic thunderclap headache?",
    "options": [
      "Saccular intracranial aneurysm",
      "Carotid body tumor",
      "Meningioma",
      "Cerebral abscess"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f3/CT_scan_-_subarachnoid_hemorrhage.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CT_scan_-_subarachnoid_hemorrhage.jpg",
      "alt": "Medical reference image",
      "filename": "CT scan - subarachnoid hemorrhage.jpg",
      "author": "Dr. George Jallo",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Aneurysmal rupture is a major cause of spontaneous subarachnoid hemorrhage.",
      "details": [
        "CTA, MRA or catheter angiography may be required depending on context and institutional protocol.",
        "Prompt recognition matters because rebleeding carries major morbidity and mortality."
      ],
      "whyOthers": [
        {
          "option": "Carotid body tumor",
          "reason": "Carotid body tumors do not cause the classic SAH CT pattern."
        },
        {
          "option": "Meningioma",
          "reason": "Meningioma may bleed rarely but is not the classic urgent source to exclude."
        },
        {
          "option": "Cerebral abscess",
          "reason": "Abscess causes ring-enhancing lesions rather than diffuse cisternal blood."
        }
      ],
      "ruleOut": [
        "Carotid body tumor: Carotid body tumors do not cause the classic SAH CT pattern.",
        "Meningioma: Meningioma may bleed rarely but is not the classic urgent source to exclude.",
        "Cerebral abscess: Abscess causes ring-enhancing lesions rather than diffuse cisternal blood."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0040",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900039",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Wrist trauma",
    "chapter": "Wrist trauma",
    "level": "Moderate",
    "prompt": "What is the usual mechanism producing the fracture shown in this wrist radiograph?",
    "options": [
      "Direct blow to the elbow",
      "Fall on an outstretched hand",
      "Twisting injury to the thumb",
      "Dashboard impact to the knee"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Colles_fracture.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Colles_fracture.JPG",
      "alt": "Medical reference image",
      "filename": "Colles fracture.JPG",
      "author": "Ashish j29",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A Colles fracture classically follows a fall on an outstretched hand.",
      "details": [
        "This mechanism produces a distal radial fracture with dorsal displacement/angulation.",
        "It is common in older adults after low-energy falls."
      ],
      "whyOthers": [
        {
          "option": "Direct blow to the elbow",
          "reason": "A direct elbow blow would not typically produce this distal radial pattern."
        },
        {
          "option": "Twisting injury to the thumb",
          "reason": "Thumb twisting is more relevant to Bennett-type injuries."
        },
        {
          "option": "Dashboard impact to the knee",
          "reason": "Dashboard knee injury causes different trauma patterns."
        }
      ],
      "ruleOut": [
        "Direct blow to the elbow: A direct elbow blow would not typically produce this distal radial pattern.",
        "Twisting injury to the thumb: Thumb twisting is more relevant to Bennett-type injuries.",
        "Dashboard impact to the knee: Dashboard knee injury causes different trauma patterns."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0041",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900040",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Wrist trauma",
    "chapter": "Wrist trauma",
    "level": "Moderate",
    "prompt": "Which classic clinical deformity corresponds to this fracture pattern?",
    "options": [
      "Claw hand",
      "Dinner-fork deformity",
      "Mallet finger",
      "Swan-neck deformity"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/dc/Colles_fracture.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Colles_fracture.JPG",
      "alt": "Medical reference image",
      "filename": "Colles fracture.JPG",
      "author": "Ashish j29",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Dorsal displacement in a Colles fracture produces the classic dinner-fork appearance.",
      "details": [
        "The deformity is a clinical correlate of the distal fragment position on radiographs.",
        "Recognizing it helps distinguish Colles from Smith fracture, which angulates volarly."
      ],
      "whyOthers": [
        {
          "option": "Claw hand",
          "reason": "Claw hand is a neuropathic posture, not a distal radial fracture deformity."
        },
        {
          "option": "Mallet finger",
          "reason": "Mallet finger involves extensor tendon injury at the distal phalanx."
        },
        {
          "option": "Swan-neck deformity",
          "reason": "Swan-neck deformity is seen in chronic finger disorders such as rheumatoid arthritis."
        }
      ],
      "ruleOut": [
        "Claw hand: Claw hand is a neuropathic posture, not a distal radial fracture deformity.",
        "Mallet finger: Mallet finger involves extensor tendon injury at the distal phalanx.",
        "Swan-neck deformity: Swan-neck deformity is seen in chronic finger disorders such as rheumatoid arthritis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0042",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900041",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Forearm trauma",
    "chapter": "Forearm trauma",
    "level": "Moderate",
    "prompt": "Which bone is fractured in the injury pattern shown in this radiograph?",
    "options": [
      "Proximal ulna",
      "Distal ulna",
      "Scaphoid",
      "Second metacarpal"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Monteggia_Fracture.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monteggia_Fracture.jpg",
      "alt": "Medical reference image",
      "filename": "Monteggia Fracture.jpg",
      "author": "Jane Agnes",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Monteggia injuries involve a fracture of the proximal ulna.",
      "details": [
        "The defining associated lesion is radial head dislocation.",
        "Both components must be recognized for proper management."
      ],
      "whyOthers": [
        {
          "option": "Distal ulna",
          "reason": "A distal ulnar fracture would suggest a different injury pattern."
        },
        {
          "option": "Scaphoid",
          "reason": "The scaphoid is a carpal bone, not the forearm shaft shown here."
        },
        {
          "option": "Second metacarpal",
          "reason": "The second metacarpal is in the hand, not the proximal forearm."
        }
      ],
      "ruleOut": [
        "Distal ulna: A distal ulnar fracture would suggest a different injury pattern.",
        "Scaphoid: The scaphoid is a carpal bone, not the forearm shaft shown here.",
        "Second metacarpal: The second metacarpal is in the hand, not the proximal forearm."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0043",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900042",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Forearm trauma",
    "chapter": "Forearm trauma",
    "level": "Moderate",
    "prompt": "Which alignment line should normally pass through the capitellum on every elbow view and can reveal the associated dislocation in this injury?",
    "options": [
      "Shenton line",
      "Radiocapitellar line",
      "Klein line",
      "Hilgenreiner line"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/ca/Monteggia_Fracture.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Monteggia_Fracture.jpg",
      "alt": "Medical reference image",
      "filename": "Monteggia Fracture.jpg",
      "author": "Jane Agnes",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The radiocapitellar line should intersect the capitellum and helps detect radial head dislocation.",
      "details": [
        "This line is particularly useful when evaluating Monteggia injuries and pediatric elbow trauma.",
        "Failure of the line to intersect the capitellum indicates malalignment."
      ],
      "whyOthers": [
        {
          "option": "Shenton line",
          "reason": "Shenton line assesses the hip."
        },
        {
          "option": "Klein line",
          "reason": "Klein line is used in slipped capital femoral epiphysis."
        },
        {
          "option": "Hilgenreiner line",
          "reason": "Hilgenreiner line is a pediatric pelvic reference line."
        }
      ],
      "ruleOut": [
        "Shenton line: Shenton line assesses the hip.",
        "Klein line: Klein line is used in slipped capital femoral epiphysis.",
        "Hilgenreiner line: Hilgenreiner line is a pediatric pelvic reference line."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0044",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900043",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Forearm trauma",
    "chapter": "Forearm trauma",
    "level": "Hard",
    "prompt": "What combination best describes the Galeazzi injury pattern shown?",
    "options": [
      "Radial shaft fracture with distal radioulnar joint disruption",
      "Ulnar shaft fracture with radial head dislocation",
      "Base of first metacarpal fracture-dislocation",
      "Distal humerus fracture with elbow dislocation"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Galeazzi_Fracture_of_Distal_Radius.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Galeazzi_Fracture_of_Distal_Radius.jpg",
      "alt": "Medical reference image",
      "filename": "Galeazzi Fracture of Distal Radius.jpg",
      "author": "Th. Zimmermann",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A Galeazzi injury is a radial shaft fracture with disruption of the distal radioulnar joint.",
      "details": [
        "The DRUJ component is easy to overlook unless specifically assessed.",
        "This distinction is fundamental because it separates Galeazzi from Monteggia injuries."
      ],
      "whyOthers": [
        {
          "option": "Ulnar shaft fracture with radial head dislocation",
          "reason": "That combination describes Monteggia injury."
        },
        {
          "option": "Base of first metacarpal fracture-dislocation",
          "reason": "That describes Bennett fracture-dislocation."
        },
        {
          "option": "Distal humerus fracture with elbow dislocation",
          "reason": "This is a different upper-limb injury pattern."
        }
      ],
      "ruleOut": [
        "Ulnar shaft fracture with radial head dislocation: That combination describes Monteggia injury.",
        "Base of first metacarpal fracture-dislocation: That describes Bennett fracture-dislocation.",
        "Distal humerus fracture with elbow dislocation: This is a different upper-limb injury pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0045",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900044",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Forearm trauma",
    "chapter": "Forearm trauma",
    "level": "Hard",
    "prompt": "Which additional radiographic clue would support distal radioulnar joint instability in this injury?",
    "options": [
      "Widening or malalignment at the DRUJ",
      "Anterior humeral line abnormality",
      "Sail sign at the elbow",
      "Patellar alta"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Galeazzi_Fracture_of_Distal_Radius.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Galeazzi_Fracture_of_Distal_Radius.jpg",
      "alt": "Medical reference image",
      "filename": "Galeazzi Fracture of Distal Radius.jpg",
      "author": "Th. Zimmermann",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "DRUJ widening or malalignment supports Galeazzi instability.",
      "details": [
        "Because the distal radioulnar joint injury determines treatment implications, it must be carefully inspected on wrist images.",
        "Ulnar variance and dislocation may also be seen depending on projection."
      ],
      "whyOthers": [
        {
          "option": "Anterior humeral line abnormality",
          "reason": "The anterior humeral line is an elbow alignment tool."
        },
        {
          "option": "Sail sign at the elbow",
          "reason": "A sail sign indicates elbow effusion."
        },
        {
          "option": "Patellar alta",
          "reason": "Patellar alta is a knee finding."
        }
      ],
      "ruleOut": [
        "Anterior humeral line abnormality: The anterior humeral line is an elbow alignment tool.",
        "Sail sign at the elbow: A sail sign indicates elbow effusion.",
        "Patellar alta: Patellar alta is a knee finding."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0046",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900045",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Hand trauma",
    "chapter": "Hand trauma",
    "level": "Moderate",
    "prompt": "Which muscle commonly displaces the metacarpal shaft fragment in the fracture-dislocation shown?",
    "options": [
      "Extensor pollicis longus",
      "Abductor pollicis longus",
      "Flexor pollicis longus",
      "Pronator quadratus"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Bennett-Faktur_seitlich.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bennett-Faktur_seitlich.jpg",
      "alt": "Medical reference image",
      "filename": "Bennett-Faktur seitlich.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The abductor pollicis longus pulls the first metacarpal shaft proximally and dorsally in Bennett fracture.",
      "details": [
        "This muscular pull contributes to the characteristic instability of the injury.",
        "Because the fracture is intra-articular, precise reduction is important."
      ],
      "whyOthers": [
        {
          "option": "Extensor pollicis longus",
          "reason": "EPL extends the thumb but is not the main deforming force here."
        },
        {
          "option": "Flexor pollicis longus",
          "reason": "FPL flexes the thumb but is not the key deforming muscle in Bennett injury."
        },
        {
          "option": "Pronator quadratus",
          "reason": "Pronator quadratus acts on the distal forearm, not the thumb metacarpal base."
        }
      ],
      "ruleOut": [
        "Extensor pollicis longus: EPL extends the thumb but is not the main deforming force here.",
        "Flexor pollicis longus: FPL flexes the thumb but is not the key deforming muscle in Bennett injury.",
        "Pronator quadratus: Pronator quadratus acts on the distal forearm, not the thumb metacarpal base."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0047",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900046",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Hand trauma",
    "chapter": "Hand trauma",
    "level": "Moderate",
    "prompt": "The fracture-dislocation shown is unstable primarily because it is intra-articular at which joint?",
    "options": [
      "Metacarpophalangeal joint of the thumb",
      "First carpometacarpal joint",
      "Radiocarpal joint",
      "Interphalangeal joint of the thumb"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Bennett-Faktur_seitlich.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bennett-Faktur_seitlich.jpg",
      "alt": "Medical reference image",
      "filename": "Bennett-Faktur seitlich.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Bennett fracture involves the base of the first metacarpal at the first carpometacarpal joint.",
      "details": [
        "A small volar-ulnar fragment remains attached to the trapezium while the metacarpal shaft is displaced.",
        "This intra-articular location explains why the injury is treated as unstable."
      ],
      "whyOthers": [
        {
          "option": "Metacarpophalangeal joint of the thumb",
          "reason": "The MCP joint is not the articular surface involved here."
        },
        {
          "option": "Radiocarpal joint",
          "reason": "The radiocarpal joint lies between the radius and carpus, not the thumb metacarpal base."
        },
        {
          "option": "Interphalangeal joint of the thumb",
          "reason": "The IP joint of the thumb is distal and unrelated to Bennett fracture."
        }
      ],
      "ruleOut": [
        "Metacarpophalangeal joint of the thumb: The MCP joint is not the articular surface involved here.",
        "Radiocarpal joint: The radiocarpal joint lies between the radius and carpus, not the thumb metacarpal base.",
        "Interphalangeal joint of the thumb: The IP joint of the thumb is distal and unrelated to Bennett fracture."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0048",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900047",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Hip trauma",
    "chapter": "Hip trauma",
    "level": "Moderate",
    "prompt": "Which specific region of the proximal femur is involved in this fracture?",
    "options": [
      "Subcapital femoral neck",
      "Intertrochanteric region",
      "Femoral head only",
      "Isolated lesser trochanter"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/X-ray_of_a_comminuted_hip_fracture.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_a_comminuted_hip_fracture.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of a comminuted hip fracture.jpg",
      "author": "Rohan R. Memon, Drashtant Patel and Nishant Juva",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The fracture is in the intertrochanteric region, making it extracapsular.",
      "details": [
        "Intertrochanteric fractures occur between the greater and lesser trochanters.",
        "Recognizing the region matters because classification influences stability assessment and fixation strategy."
      ],
      "whyOthers": [
        {
          "option": "Subcapital femoral neck",
          "reason": "Subcapital neck fractures are intracapsular and have different complication profiles."
        },
        {
          "option": "Femoral head only",
          "reason": "The femoral head is not the fractured structure here."
        },
        {
          "option": "Isolated lesser trochanter",
          "reason": "An isolated lesser trochanter fracture has a different appearance."
        }
      ],
      "ruleOut": [
        "Subcapital femoral neck: Subcapital neck fractures are intracapsular and have different complication profiles.",
        "Femoral head only: The femoral head is not the fractured structure here.",
        "Isolated lesser trochanter: An isolated lesser trochanter fracture has a different appearance."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0049",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900048",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "MSK Imaging",
    "subtopic": "Hip trauma",
    "chapter": "Hip trauma",
    "level": "Moderate",
    "prompt": "Compared with an intracapsular femoral neck fracture, which complication is relatively less likely with the injury shown?",
    "options": [
      "Avascular necrosis of the femoral head",
      "Acute pain on weight bearing",
      "Requirement for orthopaedic management",
      "Risk of postoperative immobility complications"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/X-ray_of_a_comminuted_hip_fracture.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_a_comminuted_hip_fracture.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of a comminuted hip fracture.jpg",
      "author": "Rohan R. Memon, Drashtant Patel and Nishant Juva",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Extracapsular trochanteric fractures carry a lower risk of femoral-head avascular necrosis than intracapsular neck fractures.",
      "details": [
        "This is because the retinacular blood supply is less directly jeopardized than in displaced intracapsular fractures.",
        "However, trochanteric fractures still carry substantial morbidity in older adults."
      ],
      "whyOthers": [
        {
          "option": "Acute pain on weight bearing",
          "reason": "Pain on weight bearing is common in either fracture type."
        },
        {
          "option": "Requirement for orthopaedic management",
          "reason": "Both injuries generally require orthopaedic management."
        },
        {
          "option": "Risk of postoperative immobility complications",
          "reason": "Older patients with either injury remain vulnerable to immobility-related complications."
        }
      ],
      "ruleOut": [
        "Acute pain on weight bearing: Pain on weight bearing is common in either fracture type.",
        "Requirement for orthopaedic management: Both injuries generally require orthopaedic management.",
        "Risk of postoperative immobility complications: Older patients with either injury remain vulnerable to immobility-related complications."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0050",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900049",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Acute abdomen",
    "chapter": "Acute abdomen",
    "level": "Hard",
    "prompt": "Why is an upright chest radiograph especially useful for detecting the abnormality shown here?",
    "options": [
      "Free intraperitoneal gas rises to the subdiaphragmatic region",
      "Bowel loops become fixed in the pelvis",
      "The liver becomes radiolucent in the erect position",
      "Pleural fluid disappears when the patient sits up"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Pneumoperitoneum_chest_X-ray.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumoperitoneum_chest_X-ray.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumoperitoneum chest X-ray.jpg",
      "author": "Bill Rhodes",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "On an erect film, free intraperitoneal gas rises beneath the diaphragm and becomes easier to detect.",
      "details": [
        "Even small amounts of free gas may be visible under the diaphragm on upright chest or abdominal radiographs.",
        "This is why erect imaging is commonly used when perforation is suspected and the patient is able to stand or sit upright."
      ],
      "whyOthers": [
        {
          "option": "Bowel loops become fixed in the pelvis",
          "reason": "Bowel loops do not become fixed in the pelvis as the key mechanism here."
        },
        {
          "option": "The liver becomes radiolucent in the erect position",
          "reason": "The liver does not become radiolucent in this way."
        },
        {
          "option": "Pleural fluid disappears when the patient sits up",
          "reason": "Pleural fluid does not simply disappear on sitting upright."
        }
      ],
      "ruleOut": [
        "Bowel loops become fixed in the pelvis: Bowel loops do not become fixed in the pelvis as the key mechanism here.",
        "The liver becomes radiolucent in the erect position: The liver does not become radiolucent in this way.",
        "Pleural fluid disappears when the patient sits up: Pleural fluid does not simply disappear on sitting upright."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0051",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900050",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Acute abdomen",
    "chapter": "Acute abdomen",
    "level": "Hard",
    "prompt": "On an upright radiograph, free subdiaphragmatic gas is often easiest to recognize beneath which hemidiaphragm?",
    "options": [
      "Right hemidiaphragm",
      "Left hemidiaphragm only",
      "Neither hemidiaphragm",
      "Only in the costophrenic angles"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ae/Pneumoperitoneum_chest_X-ray.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumoperitoneum_chest_X-ray.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumoperitoneum chest X-ray.jpg",
      "author": "Bill Rhodes",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "The right hemidiaphragm often provides the clearest contrast because the liver underlies it.",
      "details": [
        "On the left, the normal gastric bubble can complicate interpretation.",
        "Therefore the right subdiaphragmatic region is classically emphasized when searching for pneumoperitoneum."
      ],
      "whyOthers": [
        {
          "option": "Left hemidiaphragm only",
          "reason": "The left side may show gas too, but the right is often easier to interpret."
        },
        {
          "option": "Neither hemidiaphragm",
          "reason": "Free gas can indeed be recognized beneath a hemidiaphragm."
        },
        {
          "option": "Only in the costophrenic angles",
          "reason": "The key sign is subdiaphragmatic, not limited to the costophrenic angles."
        }
      ],
      "ruleOut": [
        "Left hemidiaphragm only: The left side may show gas too, but the right is often easier to interpret.",
        "Neither hemidiaphragm: Free gas can indeed be recognized beneath a hemidiaphragm.",
        "Only in the costophrenic angles: The key sign is subdiaphragmatic, not limited to the costophrenic angles."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0052",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900051",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Bowel obstruction",
    "chapter": "Bowel obstruction",
    "level": "Moderate",
    "prompt": "Which abdominal radiographic feature most strongly suggests small-bowel obstruction on this image?",
    "options": [
      "Central dilated loops with valvulae conniventes traversing the full width",
      "Peripheral haustra confined to the colon",
      "Gasless abdomen only",
      "Calcified gallstones in the right upper quadrant"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Upright_abdominal_X-ray_demonstrating_a_bowel_obstruction.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upright_abdominal_X-ray_demonstrating_a_bowel_obstruction.jpg",
      "alt": "Medical reference image",
      "filename": "Upright abdominal X-ray demonstrating a bowel obstruction.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Central dilated small-bowel loops with folds crossing the full lumen are typical of small-bowel obstruction.",
      "details": [
        "Valvulae conniventes extend across the entire lumen, unlike colonic haustra.",
        "Recognizing this pattern helps distinguish small-bowel from large-bowel dilatation."
      ],
      "whyOthers": [
        {
          "option": "Peripheral haustra confined to the colon",
          "reason": "Peripheral haustral loops would indicate large bowel rather than classic SBO."
        },
        {
          "option": "Gasless abdomen only",
          "reason": "A gasless abdomen alone is nonspecific."
        },
        {
          "option": "Calcified gallstones in the right upper quadrant",
          "reason": "Gallstones are unrelated to the main obstructive pattern here."
        }
      ],
      "ruleOut": [
        "Peripheral haustra confined to the colon: Peripheral haustral loops would indicate large bowel rather than classic SBO.",
        "Gasless abdomen only: A gasless abdomen alone is nonspecific.",
        "Calcified gallstones in the right upper quadrant: Gallstones are unrelated to the main obstructive pattern here."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0053",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900052",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Bowel obstruction",
    "chapter": "Bowel obstruction",
    "level": "Moderate",
    "prompt": "What accompanying plain-film feature often supports the diagnosis suggested by this abdominal radiograph?",
    "options": [
      "Multiple air-fluid levels in dilated loops",
      "Bilateral pleural plaques",
      "Complete absence of bowel gas in every case",
      "Diffuse skeletal sclerosis"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Upright_abdominal_X-ray_demonstrating_a_bowel_obstruction.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Upright_abdominal_X-ray_demonstrating_a_bowel_obstruction.jpg",
      "alt": "Medical reference image",
      "filename": "Upright abdominal X-ray demonstrating a bowel obstruction.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Multiple air-fluid levels in dilated bowel loops commonly accompany mechanical bowel obstruction.",
      "details": [
        "Although not perfectly specific, they support obstructive bowel dilatation in the correct clinical setting.",
        "CT remains superior for defining the level, cause and complications."
      ],
      "whyOthers": [
        {
          "option": "Bilateral pleural plaques",
          "reason": "Pleural plaques are thoracic findings unrelated to bowel obstruction."
        },
        {
          "option": "Complete absence of bowel gas in every case",
          "reason": "Some gas may still be present; complete absence is not required."
        },
        {
          "option": "Diffuse skeletal sclerosis",
          "reason": "Skeletal sclerosis does not address bowel obstruction."
        }
      ],
      "ruleOut": [
        "Bilateral pleural plaques: Pleural plaques are thoracic findings unrelated to bowel obstruction.",
        "Complete absence of bowel gas in every case: Some gas may still be present; complete absence is not required.",
        "Diffuse skeletal sclerosis: Skeletal sclerosis does not address bowel obstruction."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0054",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900053",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Large bowel obstruction",
    "chapter": "Large bowel obstruction",
    "level": "Moderate",
    "prompt": "What classic radiographic sign is demonstrated by the markedly dilated loop in this image?",
    "options": [
      "Coffee-bean sign",
      "Double-bubble sign",
      "String sign",
      "Apple-core sign"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Sigmoidvolvulus.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigmoidvolvulus.jpg",
      "alt": "Medical reference image",
      "filename": "Sigmoidvolvulus.jpg",
      "author": "Mont4nha",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "Sigmoid volvulus classically produces the coffee-bean sign.",
      "details": [
        "The massively dilated sigmoid loop forms a bent inner tube or coffee-bean configuration on radiographs.",
        "This imaging clue is especially useful in elderly or constipated patients with large-bowel obstruction."
      ],
      "whyOthers": [
        {
          "option": "Double-bubble sign",
          "reason": "Double-bubble sign suggests duodenal obstruction in infants."
        },
        {
          "option": "String sign",
          "reason": "String sign is associated with Crohn disease or pyloric stenosis in different contexts."
        },
        {
          "option": "Apple-core sign",
          "reason": "Apple-core sign refers to an annular constricting colonic lesion."
        }
      ],
      "ruleOut": [
        "Double-bubble sign: Double-bubble sign suggests duodenal obstruction in infants.",
        "String sign: String sign is associated with Crohn disease or pyloric stenosis in different contexts.",
        "Apple-core sign: Apple-core sign refers to an annular constricting colonic lesion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0055",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900054",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "GI & GU Imaging",
    "subtopic": "Large bowel obstruction",
    "chapter": "Large bowel obstruction",
    "level": "Moderate",
    "prompt": "If a water-soluble contrast enema were performed in this patient, which appearance would most strongly support the same diagnosis?",
    "options": [
      "Bird-beak tapering at the point of torsion",
      "Coiled-spring appearance",
      "Lead-pipe colon",
      "Thumbprinting"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/94/Sigmoidvolvulus.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigmoidvolvulus.jpg",
      "alt": "Medical reference image",
      "filename": "Sigmoidvolvulus.jpg",
      "author": "Mont4nha",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "verification": "Commons file page verified; remote image loading depends on internet access."
    },
    "explanation": {
      "quick": "A bird-beak tapering appearance at the twist supports sigmoid volvulus.",
      "details": [
        "Contrast studies can both diagnose and sometimes therapeutically decompress sigmoid volvulus, depending on the scenario.",
        "The bird-beak corresponds to the point where the twisted lumen tapers."
      ],
      "whyOthers": [
        {
          "option": "Coiled-spring appearance",
          "reason": "A coiled-spring appearance is associated with intussusception."
        },
        {
          "option": "Lead-pipe colon",
          "reason": "Lead-pipe colon describes chronic ulcerative colitis."
        },
        {
          "option": "Thumbprinting",
          "reason": "Thumbprinting suggests mucosal edema or ischemia rather than torsion."
        }
      ],
      "ruleOut": [
        "Coiled-spring appearance: A coiled-spring appearance is associated with intussusception.",
        "Lead-pipe colon: Lead-pipe colon describes chronic ulcerative colitis.",
        "Thumbprinting: Thumbprinting suggests mucosal edema or ischemia rather than torsion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B1-0056",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900055",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Bone dysplasia",
    "chapter": "Bone dysplasia",
    "level": "Moderate",
    "prompt": "Which skeletal dysplasia best accounts for the widespread sclerosis and internal vertebral outlines in these films?",
    "options": [
      "Achondroplasia",
      "Osteoporosis",
      "Osteomalacia",
      "Osteopetrosis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/de/Osteopetrose_mit_bone-in-bone_Erscheinungsbild_vor_allem_an_der_HWS_19M_-_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteopetrose_mit_bone-in-bone_Erscheinungsbild_vor_allem_an_der_HWS_19M_-_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Osteopetrose mit bone-in-bone Erscheinungsbild vor allem an der HWS 19M - CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/de/Osteopetrose_mit_bone-in-bone_Erscheinungsbild_vor_allem_an_der_HWS_19M_-_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A bone-within-bone pattern with generalized osteosclerosis favors osteopetrosis.",
      "details": [
        "Defective osteoclastic bone resorption is the underlying mechanism.",
        "Dense bone may still be brittle and marrow cavities can be narrowed."
      ],
      "whyOthers": [
        {
          "option": "Achondroplasia",
          "reason": "Produces disproportionate shortening and characteristic spinal configuration."
        },
        {
          "option": "Osteoporosis",
          "reason": "Reduces rather than increases bone density."
        },
        {
          "option": "Osteomalacia",
          "reason": "Usually reduces mineralization; Looser zones may occur."
        }
      ],
      "ruleOut": [
        "Achondroplasia: Produces disproportionate shortening and characteristic spinal configuration.",
        "Osteoporosis: Reduces rather than increases bone density.",
        "Osteomalacia: Usually reduces mineralization; Looser zones may occur."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0061",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900056",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Neonatal abdomen",
    "chapter": "Neonatal abdomen",
    "level": "Moderate",
    "prompt": "In a premature infant with abdominal distension, which diagnosis best explains this radiograph?",
    "options": [
      "Hirschsprung disease",
      "Pyloric stenosis",
      "Duodenal atresia",
      "Necrotizing enterocolitis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Pneumatosis_intestinalis_und_hepatis_bei_NEC_0W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumatosis_intestinalis_und_hepatis_bei_NEC_0W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumatosis intestinalis und hepatis bei NEC 0W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Pneumatosis_intestinalis_und_hepatis_bei_NEC_0W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Intramural bowel gas in this clinical setting strongly supports necrotizing enterocolitis.",
      "details": [
        "Branching portal venous gas may accompany severe disease.",
        "Serial films assess progression and detect free intraperitoneal gas."
      ],
      "whyOthers": [
        {
          "option": "Hirschsprung disease",
          "reason": "Causes distal functional obstruction, not typical bowel-wall gas."
        },
        {
          "option": "Pyloric stenosis",
          "reason": "Produces gastric outlet obstruction without bowel-wall gas."
        },
        {
          "option": "Duodenal atresia",
          "reason": "Usually produces two dominant gas bubbles and little distal gas."
        }
      ],
      "ruleOut": [
        "Hirschsprung disease: Causes distal functional obstruction, not typical bowel-wall gas.",
        "Pyloric stenosis: Produces gastric outlet obstruction without bowel-wall gas.",
        "Duodenal atresia: Usually produces two dominant gas bubbles and little distal gas."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0062",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900057",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Pulmonary edema",
    "chapter": "Pulmonary edema",
    "level": "Moderate",
    "prompt": "Which process best accounts for the bilateral air-space abnormality in this chest radiograph?",
    "options": [
      "Solitary pulmonary nodule",
      "Unilateral pneumothorax",
      "Isolated pleural plaque",
      "Pulmonary edema"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/75/Pulmonary_oedema.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pulmonary_oedema.jpg",
      "alt": "Medical reference image",
      "filename": "Pulmonary oedema.jpg",
      "author": "Frank Gaillard",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/75/Pulmonary_oedema.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Bilateral air-space shadowing is consistent with pulmonary edema in the appropriate clinical setting.",
      "details": [
        "Hydrostatic edema may be accompanied by vascular redistribution and septal lines.",
        "Permeability edema may occur without cardiac enlargement."
      ],
      "whyOthers": [
        {
          "option": "Solitary pulmonary nodule",
          "reason": "Is a discrete focal opacity."
        },
        {
          "option": "Unilateral pneumothorax",
          "reason": "Causes focal pleural lucency."
        },
        {
          "option": "Isolated pleural plaque",
          "reason": "Is a localized pleural lesion."
        }
      ],
      "ruleOut": [
        "Solitary pulmonary nodule: Is a discrete focal opacity.",
        "Unilateral pneumothorax: Causes focal pleural lucency.",
        "Isolated pleural plaque: Is a localized pleural lesion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0063",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900058",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Perforation",
    "chapter": "Perforation",
    "level": "Moderate",
    "prompt": "Which urgent abnormality should be recognized on this radiograph?",
    "options": [
      "Cholelithiasis",
      "Ascites",
      "Pneumoperitoneum",
      "Pneumomediastinum"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/FreeairXray.png/500px-FreeairXray.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:FreeairXray.png",
      "alt": "Medical reference image",
      "filename": "FreeairXray.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a2/FreeairXray.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Free intraperitoneal air is the key finding.",
      "details": [
        "Hollow-viscus perforation is a major cause outside the postoperative setting.",
        "CT can locate the source and demonstrate associated inflammatory change."
      ],
      "whyOthers": [
        {
          "option": "Cholelithiasis",
          "reason": "May cause focal gallbladder calculi rather than free gas."
        },
        {
          "option": "Ascites",
          "reason": "Is free fluid, not gas."
        },
        {
          "option": "Pneumomediastinum",
          "reason": "Outlines mediastinal structures rather than the peritoneal cavity."
        }
      ],
      "ruleOut": [
        "Cholelithiasis: May cause focal gallbladder calculi rather than free gas.",
        "Ascites: Is free fluid, not gas.",
        "Pneumomediastinum: Outlines mediastinal structures rather than the peritoneal cavity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0064",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900059",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Radiographic signs",
    "chapter": "Radiographic signs",
    "level": "Moderate",
    "prompt": "Which sign is demonstrated when gas makes both sides of a bowel wall visible?",
    "options": [
      "Lead-pipe sign",
      "Rigler sign",
      "String sign",
      "Thumbprinting"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Double_wall_sign.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Double_wall_sign.jpg",
      "alt": "Medical reference image",
      "filename": "Double wall sign.jpg",
      "author": "Scott1751",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6a/Double_wall_sign.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Gas on both the intraluminal and peritoneal surfaces outlines the bowel wall.",
      "details": [
        "The sign can be visible on a supine film when free air is substantial.",
        "Adjacent gas-filled loops may occasionally mimic this appearance."
      ],
      "whyOthers": [
        {
          "option": "Lead-pipe sign",
          "reason": "Describes loss of colonic haustra."
        },
        {
          "option": "String sign",
          "reason": "Refers to a narrowed lumen on contrast imaging."
        },
        {
          "option": "Thumbprinting",
          "reason": "Reflects thickened bowel folds."
        }
      ],
      "ruleOut": [
        "Lead-pipe sign: Describes loss of colonic haustra.",
        "String sign: Refers to a narrowed lumen on contrast imaging.",
        "Thumbprinting: Reflects thickened bowel folds."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0065",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900060",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Shoulder trauma",
    "chapter": "Shoulder trauma",
    "level": "Moderate",
    "prompt": "Which direction of glenohumeral dislocation is most consistent with this projection?",
    "options": [
      "Posterior",
      "Anterior",
      "Inferior (luxatio erecta)",
      "No dislocation"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/AnterDisAP.png/960px-AnterDisAP.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AnterDisAP.png",
      "alt": "Medical reference image",
      "filename": "AnterDisAP.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/37/AnterDisAP.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The humeral head is displaced from the glenoid in the anterior direction.",
      "details": [
        "An axillary or scapular-Y view helps confirm direction.",
        "Associated Hill-Sachs and Bankart injuries should be assessed."
      ],
      "whyOthers": [
        {
          "option": "Posterior",
          "reason": "Often produces an internally rotated, rounded humeral head on AP imaging."
        },
        {
          "option": "Inferior (luxatio erecta)",
          "reason": "Typically places the arm in marked abduction."
        },
        {
          "option": "No dislocation",
          "reason": "Would preserve glenohumeral congruity."
        }
      ],
      "ruleOut": [
        "Posterior: Often produces an internally rotated, rounded humeral head on AP imaging.",
        "Inferior (luxatio erecta): Typically places the arm in marked abduction.",
        "No dislocation: Would preserve glenohumeral congruity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0066",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900061",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Foreign bodies",
    "chapter": "Foreign bodies",
    "level": "Moderate",
    "prompt": "A child has swallowed a round radiopaque object. Which location is favored by its en face appearance on the frontal film?",
    "options": [
      "Pericardium",
      "Esophagus",
      "Pleural cavity",
      "Trachea"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/74/CoinAP.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CoinAP.jpg",
      "alt": "Medical reference image",
      "filename": "CoinAP.jpg",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/74/CoinAP.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An esophageal coin typically lies in the coronal plane and appears circular on AP imaging.",
      "details": [
        "A lateral projection helps confirm location.",
        "A button battery must be excluded by looking for a double rim and step-off."
      ],
      "whyOthers": [
        {
          "option": "Pericardium",
          "reason": "Is not part of the alimentary passage."
        },
        {
          "option": "Pleural cavity",
          "reason": "Is an unlikely route after swallowing."
        },
        {
          "option": "Trachea",
          "reason": "A coin in the trachea more often appears edge-on on AP projection."
        }
      ],
      "ruleOut": [
        "Pericardium: Is not part of the alimentary passage.",
        "Pleural cavity: Is an unlikely route after swallowing.",
        "Trachea: A coin in the trachea more often appears edge-on on AP projection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0067",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900062",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Wrist trauma",
    "chapter": "Wrist trauma",
    "level": "Moderate",
    "prompt": "Which carpal bone is fractured in this radiograph?",
    "options": [
      "Lunate",
      "Capitate",
      "Scaphoid",
      "Pisiform"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/ScaphoidFrac.png/500px-ScaphoidFrac.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:ScaphoidFrac.png",
      "alt": "Medical reference image",
      "filename": "ScaphoidFrac.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/de/ScaphoidFrac.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The fracture involves the scaphoid on the radial side of the wrist.",
      "details": [
        "The proximal fragment has a vulnerable retrograde blood supply.",
        "MRI can detect radiographically occult fractures."
      ],
      "whyOthers": [
        {
          "option": "Lunate",
          "reason": "Lies centrally in the proximal carpal row."
        },
        {
          "option": "Capitate",
          "reason": "Is in the distal carpal row."
        },
        {
          "option": "Pisiform",
          "reason": "Lies on the ulnar volar side."
        }
      ],
      "ruleOut": [
        "Lunate: Lies centrally in the proximal carpal row.",
        "Capitate: Is in the distal carpal row.",
        "Pisiform: Lies on the ulnar volar side."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0068",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900063",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Shoulder trauma",
    "chapter": "Shoulder trauma",
    "level": "Moderate",
    "prompt": "What dislocation is demonstrated by the pre-reduction rounded humeral head appearance?",
    "options": [
      "Elbow dislocation",
      "Anterior shoulder dislocation",
      "Posterior shoulder dislocation",
      "Acromioclavicular separation"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/be/Lightbulb_sign_-_posterior_shoulder_dislocation_-_Roe_vor_und_nach_Reposition_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lightbulb_sign_-_posterior_shoulder_dislocation_-_Roe_vor_und_nach_Reposition_001.jpg",
      "alt": "Medical reference image",
      "filename": "Lightbulb sign - posterior shoulder dislocation - Roe vor und nach Reposition 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/be/Lightbulb_sign_-_posterior_shoulder_dislocation_-_Roe_vor_und_nach_Reposition_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Fixed internal rotation produces the characteristic light-bulb appearance in posterior dislocation.",
      "details": [
        "Seizures and electrical injuries are recognized mechanisms.",
        "An axillary projection is important because AP films can be misleading."
      ],
      "whyOthers": [
        {
          "option": "Elbow dislocation",
          "reason": "Involves a different joint."
        },
        {
          "option": "Anterior shoulder dislocation",
          "reason": "Usually displaces the head anteroinferiorly."
        },
        {
          "option": "Acromioclavicular separation",
          "reason": "Affects the clavicle-acromion relationship."
        }
      ],
      "ruleOut": [
        "Elbow dislocation: Involves a different joint.",
        "Anterior shoulder dislocation: Usually displaces the head anteroinferiorly.",
        "Acromioclavicular separation: Affects the clavicle-acromion relationship."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0069",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900064",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Foot trauma",
    "chapter": "Foot trauma",
    "level": "Moderate",
    "prompt": "Which joint complex is disrupted in these radiographs and CT reconstructions?",
    "options": [
      "Chopart joint",
      "Lisfranc (tarsometatarsal) complex",
      "Ankle mortise",
      "Subtalar joint"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Lisfranc-Luxationsfraktur_22M_-_CR_und_Volumen_Rendering_aus_CT-Datensatz_-_001.jpg/960px-Lisfranc-Luxationsfraktur_22M_-_CR_und_Volumen_Rendering_aus_CT-Datensatz_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lisfranc-Luxationsfraktur_22M_-_CR_und_Volumen_Rendering_aus_CT-Datensatz_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Lisfranc-Luxationsfraktur 22M - CR und Volumen Rendering aus CT-Datensatz - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Lisfranc-Luxationsfraktur_22M_-_CR_und_Volumen_Rendering_aus_CT-Datensatz_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Displacement at the metatarsal bases indicates Lisfranc injury.",
      "details": [
        "Alignment of the second metatarsal with the intermediate cuneiform is a key check.",
        "Weight-bearing films may reveal subtle instability when safe and clinically appropriate."
      ],
      "whyOthers": [
        {
          "option": "Chopart joint",
          "reason": "Is the more proximal transverse tarsal articulation."
        },
        {
          "option": "Ankle mortise",
          "reason": "Is formed by the distal tibia, fibula and talus."
        },
        {
          "option": "Subtalar joint",
          "reason": "Lies between talus and calcaneus."
        }
      ],
      "ruleOut": [
        "Chopart joint: Is the more proximal transverse tarsal articulation.",
        "Ankle mortise: Is formed by the distal tibia, fibula and talus.",
        "Subtalar joint: Lies between talus and calcaneus."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0070",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900065",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Ankle trauma",
    "chapter": "Ankle trauma",
    "level": "Moderate",
    "prompt": "Classify the fibular fracture by its level relative to the distal tibiofibular syndesmosis.",
    "options": [
      "Jones fracture",
      "Weber A",
      "Weber B",
      "Weber C"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Weber-B_Fraktur_61W_-_CR_2_Ebenen_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Weber-B_Fraktur_61W_-_CR_2_Ebenen_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Weber-B Fraktur 61W - CR 2 Ebenen - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Weber-B_Fraktur_61W_-_CR_2_Ebenen_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The fibular fracture is at the syndesmotic level, defining Weber B.",
      "details": [
        "Medial clear-space widening may indicate associated deltoid injury.",
        "Fracture level alone does not determine ankle stability."
      ],
      "whyOthers": [
        {
          "option": "Jones fracture",
          "reason": "Involves the fifth metatarsal."
        },
        {
          "option": "Weber A",
          "reason": "Lies below the syndesmosis."
        },
        {
          "option": "Weber C",
          "reason": "Lies above the syndesmosis."
        }
      ],
      "ruleOut": [
        "Jones fracture: Involves the fifth metatarsal.",
        "Weber A: Lies below the syndesmosis.",
        "Weber C: Lies above the syndesmosis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0071",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900066",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Bone tumors",
    "chapter": "Bone tumors",
    "level": "Moderate",
    "prompt": "Which aggressive primary bone tumor is most consistent with the tibial lesion shown?",
    "options": [
      "Enostosis",
      "Osteochondroma",
      "Simple bone cyst",
      "Osteosarcoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Osteosarcoma_of_the_tibia.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteosarcoma_of_the_tibia.png",
      "alt": "Medical reference image",
      "filename": "Osteosarcoma of the tibia.png",
      "author": "Yousef Samir",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/36/Osteosarcoma_of_the_tibia.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Aggressive bone destruction with tumor bone formation supports osteosarcoma.",
      "details": [
        "The metaphysis of long bones around the knee is a common site.",
        "MRI assesses local extent and CT of the chest is used for lung staging."
      ],
      "whyOthers": [
        {
          "option": "Enostosis",
          "reason": "Is a small benign sclerotic focus."
        },
        {
          "option": "Osteochondroma",
          "reason": "Is a surface exostosis continuous with cortex and medulla."
        },
        {
          "option": "Simple bone cyst",
          "reason": "Typically has a nonaggressive margin."
        }
      ],
      "ruleOut": [
        "Enostosis: Is a small benign sclerotic focus.",
        "Osteochondroma: Is a surface exostosis continuous with cortex and medulla.",
        "Simple bone cyst: Typically has a nonaggressive margin."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0072",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900067",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Sacroiliac joints",
    "chapter": "Sacroiliac joints",
    "level": "Moderate",
    "prompt": "Which diagnosis best matches the iliac-sided sclerosis at the sacroiliac joints?",
    "options": [
      "Hip osteoarthritis",
      "Osteopetrosis",
      "Ankylosing spondylitis",
      "Osteitis condensans ilii"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Osteitis_condensans_ilii_40W_-_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteitis_condensans_ilii_40W_-_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Osteitis condensans ilii 40W - CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Osteitis_condensans_ilii_40W_-_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Iliac-sided triangular sclerosis with relatively preserved joint spaces favors osteitis condensans ilii.",
      "details": [
        "It is often an incidental or mechanical stress-related finding.",
        "MRI may help distinguish inflammatory sacroiliitis if clinical suspicion persists."
      ],
      "whyOthers": [
        {
          "option": "Hip osteoarthritis",
          "reason": "Centers on the femoroacetabular joint."
        },
        {
          "option": "Osteopetrosis",
          "reason": "Produces more generalized osteosclerosis."
        },
        {
          "option": "Ankylosing spondylitis",
          "reason": "May produce erosions, joint-space changes and ankylosis."
        }
      ],
      "ruleOut": [
        "Hip osteoarthritis: Centers on the femoroacetabular joint.",
        "Osteopetrosis: Produces more generalized osteosclerosis.",
        "Ankylosing spondylitis: May produce erosions, joint-space changes and ankylosis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0073",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900068",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Elbow trauma",
    "chapter": "Elbow trauma",
    "level": "Moderate",
    "prompt": "Which fracture is shown around the distal humerus?",
    "options": [
      "Medial clavicular fracture",
      "Supracondylar humeral fracture",
      "Radial neck fracture",
      "Olecranon fracture"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/Supracondylarfrac.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Supracondylarfrac.png",
      "alt": "Medical reference image",
      "filename": "Supracondylarfrac.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/09/Supracondylarfrac.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The injury crosses the distal humerus above the condyles.",
      "details": [
        "The anterior humeral line helps assess sagittal displacement.",
        "Brachial artery and median nerve function require assessment."
      ],
      "whyOthers": [
        {
          "option": "Medial clavicular fracture",
          "reason": "Is remote from the elbow."
        },
        {
          "option": "Radial neck fracture",
          "reason": "Involves the proximal radius."
        },
        {
          "option": "Olecranon fracture",
          "reason": "Involves the proximal ulna."
        }
      ],
      "ruleOut": [
        "Medial clavicular fracture: Is remote from the elbow.",
        "Radial neck fracture: Involves the proximal radius.",
        "Olecranon fracture: Involves the proximal ulna."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0074",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900069",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Hip disorders",
    "chapter": "Hip disorders",
    "level": "Moderate",
    "prompt": "What disorder is demonstrated by the abnormal relationship of the femoral head and neck across the physis?",
    "options": [
      "Slipped capital femoral epiphysis",
      "Developmental hip dysplasia",
      "Intertrochanteric fracture",
      "Perthes disease"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Slipped_capital_femoral_epiphysis.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Slipped_capital_femoral_epiphysis.jpg",
      "alt": "Medical reference image",
      "filename": "Slipped capital femoral epiphysis.jpg",
      "author": "Dr. Jochen Lengerke",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Slipped_capital_femoral_epiphysis.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Displacement through the proximal femoral growth plate indicates SCFE.",
      "details": [
        "Klein's line may fail to intersect the epiphysis.",
        "An unstable slip requires urgent orthopedic assessment; avoid forced frog-leg positioning."
      ],
      "whyOthers": [
        {
          "option": "Developmental hip dysplasia",
          "reason": "Primarily affects acetabular coverage and hip stability."
        },
        {
          "option": "Intertrochanteric fracture",
          "reason": "Is extracapsular and unrelated to the physis."
        },
        {
          "option": "Perthes disease",
          "reason": "Is osteonecrosis of the capital epiphysis."
        }
      ],
      "ruleOut": [
        "Developmental hip dysplasia: Primarily affects acetabular coverage and hip stability.",
        "Intertrochanteric fracture: Is extracapsular and unrelated to the physis.",
        "Perthes disease: Is osteonecrosis of the capital epiphysis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0075",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900070",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Limb alignment",
    "chapter": "Limb alignment",
    "level": "Moderate",
    "prompt": "What condition is favored by the proximal tibial deformity in this child's radiograph?",
    "options": [
      "Slipped capital femoral epiphysis",
      "Genu valgum",
      "Osgood-Schlatter disease",
      "Blount disease"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/85/Morbus_Blount_1-2jw_-_Roe_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morbus_Blount_1-2jw_-_Roe_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Morbus Blount 1-2jw - Roe ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/85/Morbus_Blount_1-2jw_-_Roe_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Medial proximal tibial growth disturbance produces tibia vara in Blount disease.",
      "details": [
        "The metaphyseal-diaphyseal angle helps distinguish pathologic bowing.",
        "Progressive asymmetric deformity warrants orthopedic review."
      ],
      "whyOthers": [
        {
          "option": "Slipped capital femoral epiphysis",
          "reason": "Affects the proximal femur."
        },
        {
          "option": "Genu valgum",
          "reason": "Produces the opposite coronal angulation."
        },
        {
          "option": "Osgood-Schlatter disease",
          "reason": "Affects the tibial tubercle apophysis."
        }
      ],
      "ruleOut": [
        "Slipped capital femoral epiphysis: Affects the proximal femur.",
        "Genu valgum: Produces the opposite coronal angulation.",
        "Osgood-Schlatter disease: Affects the tibial tubercle apophysis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0076",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900071",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Neonatal lung",
    "chapter": "Neonatal lung",
    "level": "Moderate",
    "prompt": "In a previously ventilated premature infant, what chronic lung disorder is most consistent with this film?",
    "options": [
      "Isolated pleural effusion",
      "Bronchopulmonary dysplasia",
      "Congenital diaphragmatic hernia",
      "Transient tachypnea of the newborn"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/82/CXR_-_Bronchopulmonary_dysplasia.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CXR_-_Bronchopulmonary_dysplasia.jpg",
      "alt": "Medical reference image",
      "filename": "CXR - Bronchopulmonary dysplasia.jpg",
      "author": "Pulmonological",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/82/CXR_-_Bronchopulmonary_dysplasia.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The heterogeneous coarse lung pattern is compatible with chronic lung disease of prematurity.",
      "details": [
        "Abnormal alveolar development contributes to the condition.",
        "Diagnosis integrates oxygen or respiratory support requirements with gestational age."
      ],
      "whyOthers": [
        {
          "option": "Isolated pleural effusion",
          "reason": "Does not explain diffuse chronic parenchymal change."
        },
        {
          "option": "Congenital diaphragmatic hernia",
          "reason": "May show bowel in the thorax."
        },
        {
          "option": "Transient tachypnea of the newborn",
          "reason": "Usually resolves in the first days of life."
        }
      ],
      "ruleOut": [
        "Isolated pleural effusion: Does not explain diffuse chronic parenchymal change.",
        "Congenital diaphragmatic hernia: May show bowel in the thorax.",
        "Transient tachypnea of the newborn: Usually resolves in the first days of life."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0077",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900072",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Skeletal dysplasia",
    "chapter": "Skeletal dysplasia",
    "level": "Moderate",
    "prompt": "Which skeletal dysplasia is suggested by the markedly narrowed thorax and shortened ribs?",
    "options": [
      "Osteogenesis imperfecta",
      "Isolated scoliosis",
      "Jeune syndrome",
      "Marfan syndrome"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Jeune_11m.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jeune_11m.png",
      "alt": "Medical reference image",
      "filename": "Jeune 11m.png",
      "author": "Kinderradiologie Olgahospital Klinikum Stuttgart (Zieger M)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b3/Jeune_11m.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A small thoracic cage with short ribs supports asphyxiating thoracic dystrophy.",
      "details": [
        "It is a ciliopathy with variable extraskeletal involvement.",
        "Pulmonary hypoplasia contributes to respiratory compromise."
      ],
      "whyOthers": [
        {
          "option": "Osteogenesis imperfecta",
          "reason": "Classically causes bone fragility and fractures."
        },
        {
          "option": "Isolated scoliosis",
          "reason": "Does not explain generalized rib shortening."
        },
        {
          "option": "Marfan syndrome",
          "reason": "Usually causes elongated skeletal proportions."
        }
      ],
      "ruleOut": [
        "Osteogenesis imperfecta: Classically causes bone fragility and fractures.",
        "Isolated scoliosis: Does not explain generalized rib shortening.",
        "Marfan syndrome: Usually causes elongated skeletal proportions."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0078",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900073",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Calcifications",
    "chapter": "Calcifications",
    "level": "Moderate",
    "prompt": "Which pathological diagnosis is particularly concerning with this mammographic calcification pattern?",
    "options": [
      "Ductal carcinoma in situ",
      "Simple cyst",
      "Gynecomastia",
      "Lipoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/66/Mammogram_microcalcifications_in_carcinoma_in_situ,_CC,_details.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mammogram_microcalcifications_in_carcinoma_in_situ,_CC,_details.png",
      "alt": "Medical reference image",
      "filename": "Mammogram microcalcifications in carcinoma in situ, CC, details.png",
      "author": "Jmarchn",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/66/Mammogram_microcalcifications_in_carcinoma_in_situ,_CC,_details.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Suspicious clustered microcalcifications may represent DCIS.",
      "details": [
        "Fine pleomorphic or linear branching morphology increases suspicion.",
        "Image-guided tissue sampling establishes histology."
      ],
      "whyOthers": [
        {
          "option": "Simple cyst",
          "reason": "Usually lacks suspicious grouped microcalcifications."
        },
        {
          "option": "Gynecomastia",
          "reason": "Is a retroareolar glandular pattern."
        },
        {
          "option": "Lipoma",
          "reason": "Is a fat-containing mass."
        }
      ],
      "ruleOut": [
        "Simple cyst: Usually lacks suspicious grouped microcalcifications.",
        "Gynecomastia: Is a retroareolar glandular pattern.",
        "Lipoma: Is a fat-containing mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0079",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900074",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Solid breast lesions",
    "chapter": "Solid breast lesions",
    "level": "Moderate",
    "prompt": "Which benign solid breast lesion is the most likely correlate of this ultrasound image?",
    "options": [
      "Simple cyst",
      "Fibroadenoma",
      "Fat necrosis",
      "Abscess"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Breast_US_Fibroadenoma_0531093326375_Nevit.jpg/330px-Breast_US_Fibroadenoma_0531093326375_Nevit.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Breast_US_Fibroadenoma_0531093326375_Nevit.jpg",
      "alt": "Medical reference image",
      "filename": "Breast US Fibroadenoma 0531093326375 Nevit.jpg",
      "author": "Nevit Dilmen",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Breast_US_Fibroadenoma_0531093326375_Nevit.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A circumscribed solid mass with benign morphology is compatible with fibroadenoma.",
      "details": [
        "Parallel orientation and smooth margins support benignity but are not proof.",
        "BI-RADS assessment and patient age guide follow-up or biopsy."
      ],
      "whyOthers": [
        {
          "option": "Simple cyst",
          "reason": "Should be anechoic with posterior enhancement."
        },
        {
          "option": "Fat necrosis",
          "reason": "Can have variable echogenicity and oil cysts."
        },
        {
          "option": "Abscess",
          "reason": "Usually has complex fluid and inflammatory features."
        }
      ],
      "ruleOut": [
        "Simple cyst: Should be anechoic with posterior enhancement.",
        "Fat necrosis: Can have variable echogenicity and oil cysts.",
        "Abscess: Usually has complex fluid and inflammatory features."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0080",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900075",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Fibroepithelial tumors",
    "chapter": "Fibroepithelial tumors",
    "level": "Moderate",
    "prompt": "In a rapidly enlarging breast mass, which fibroepithelial tumor is an important possibility on this mammogram?",
    "options": [
      "Phyllodes tumor",
      "Gynecomastia",
      "Simple oil cyst",
      "Duct ectasia"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Phylloidestumor_der_Mamma_-_Mammographie.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Phylloidestumor_der_Mamma_-_Mammographie.jpg",
      "alt": "Medical reference image",
      "filename": "Phylloidestumor der Mamma - Mammographie.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/76/Phylloidestumor_der_Mamma_-_Mammographie.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A large circumscribed breast mass with rapid growth raises concern for phyllodes tumor.",
      "details": [
        "Imaging overlaps considerably with fibroadenoma.",
        "Histologic assessment is needed to distinguish benign, borderline and malignant forms."
      ],
      "whyOthers": [
        {
          "option": "Gynecomastia",
          "reason": "Is a male glandular proliferation."
        },
        {
          "option": "Simple oil cyst",
          "reason": "Usually has a fat-containing appearance."
        },
        {
          "option": "Duct ectasia",
          "reason": "Produces dilated ducts rather than a large fibroepithelial mass."
        }
      ],
      "ruleOut": [
        "Gynecomastia: Is a male glandular proliferation.",
        "Simple oil cyst: Usually has a fat-containing appearance.",
        "Duct ectasia: Produces dilated ducts rather than a large fibroepithelial mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0081",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900076",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Fat necrosis",
    "chapter": "Fat necrosis",
    "level": "Moderate",
    "prompt": "What benign process is suggested by the oil cysts in this mammogram?",
    "options": [
      "Ductal carcinoma in situ",
      "Fat necrosis",
      "Inflammatory breast carcinoma",
      "Abscess"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/90/Oelzysten_in_Mammographie_-_75jw_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oelzysten_in_Mammographie_-_75jw_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Oelzysten in Mammographie - 75jw - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/90/Oelzysten_in_Mammographie_-_75jw_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Oil cyst formation is characteristic of fat necrosis.",
      "details": [
        "Trauma, surgery and radiotherapy may precede it.",
        "Rim calcification can develop as the lesion evolves."
      ],
      "whyOthers": [
        {
          "option": "Ductal carcinoma in situ",
          "reason": "Often produces suspicious microcalcifications."
        },
        {
          "option": "Inflammatory breast carcinoma",
          "reason": "Usually causes skin thickening and edema rather than classic oil cysts."
        },
        {
          "option": "Abscess",
          "reason": "Is generally a complex inflammatory collection."
        }
      ],
      "ruleOut": [
        "Ductal carcinoma in situ: Often produces suspicious microcalcifications.",
        "Inflammatory breast carcinoma: Usually causes skin thickening and edema rather than classic oil cysts.",
        "Abscess: Is generally a complex inflammatory collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0082",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900077",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Ductal lesions",
    "chapter": "Ductal lesions",
    "level": "Moderate",
    "prompt": "With unilateral bloody nipple discharge, what intraductal lesion is most likely in this sonographic example?",
    "options": [
      "Lipoma",
      "Simple cyst",
      "Fibroadenoma",
      "Intraductal papilloma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/86/Ultrasound_12070I6_intraductal_papilloma_nevit.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ultrasound_12070I6_intraductal_papilloma_nevit.jpg",
      "alt": "Medical reference image",
      "filename": "Ultrasound 12070I6 intraductal papilloma nevit.jpg",
      "author": "Nevit Dilmen",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/86/Ultrasound_12070I6_intraductal_papilloma_nevit.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A solid lesion within a dilated duct can represent an intraductal papilloma.",
      "details": [
        "Doppler may show an internal vascular pedicle.",
        "Atypia and radiologic-pathologic concordance affect management."
      ],
      "whyOthers": [
        {
          "option": "Lipoma",
          "reason": "Is predominantly fatty tissue."
        },
        {
          "option": "Simple cyst",
          "reason": "Contains no solid intraductal component."
        },
        {
          "option": "Fibroadenoma",
          "reason": "Is usually an extr ductal solid mass."
        }
      ],
      "ruleOut": [
        "Lipoma: Is predominantly fatty tissue.",
        "Simple cyst: Contains no solid intraductal component.",
        "Fibroadenoma: Is usually an extr ductal solid mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0083",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900078",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Traumatic hemorrhage",
    "chapter": "Traumatic hemorrhage",
    "level": "Moderate",
    "prompt": "Which extra-axial hemorrhage is demonstrated on this CT?",
    "options": [
      "Intraventricular hemorrhage",
      "Epidural hematoma",
      "Subarachnoid hemorrhage",
      "Subdural hematoma"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/Grosses_epidurales_Haematom_nach_Sturz_87W_-_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grosses_epidurales_Haematom_nach_Sturz_87W_-_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Grosses epidurales Haematom nach Sturz 87W - CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/36/Grosses_epidurales_Haematom_nach_Sturz_87W_-_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A lentiform extra-axial blood collection favors epidural hematoma.",
      "details": [
        "Dural attachment at sutures limits typical spread.",
        "Mass effect and neurologic status are key to emergency management."
      ],
      "whyOthers": [
        {
          "option": "Intraventricular hemorrhage",
          "reason": "Collects within the ventricular system."
        },
        {
          "option": "Subarachnoid hemorrhage",
          "reason": "Tracks through sulci and cisterns."
        },
        {
          "option": "Subdural hematoma",
          "reason": "Typically has a crescentic contour."
        }
      ],
      "ruleOut": [
        "Intraventricular hemorrhage: Collects within the ventricular system.",
        "Subarachnoid hemorrhage: Tracks through sulci and cisterns.",
        "Subdural hematoma: Typically has a crescentic contour."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0084",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900079",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Traumatic hemorrhage",
    "chapter": "Traumatic hemorrhage",
    "level": "Moderate",
    "prompt": "Which compartment contains the bilateral extra-axial collections?",
    "options": [
      "Intramedullary spinal compartment",
      "Epidural space",
      "Ventricular system",
      "Subdural space"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/BilateralSubDur.png/500px-BilateralSubDur.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BilateralSubDur.png",
      "alt": "Medical reference image",
      "filename": "BilateralSubDur.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/20/BilateralSubDur.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The broad crescentic collections conform to the cerebral convexities.",
      "details": [
        "Bridging vein injury is a common mechanism.",
        "Subdural collections can cross sutures but are restricted by dural reflections."
      ],
      "whyOthers": [
        {
          "option": "Intramedullary spinal compartment",
          "reason": "Is outside the cranial image."
        },
        {
          "option": "Epidural space",
          "reason": "Collections usually have a lentiform configuration."
        },
        {
          "option": "Ventricular system",
          "reason": "Is located centrally within the brain."
        }
      ],
      "ruleOut": [
        "Intramedullary spinal compartment: Is outside the cranial image.",
        "Epidural space: Collections usually have a lentiform configuration.",
        "Ventricular system: Is located centrally within the brain."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0085",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900080",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Ischemic stroke",
    "chapter": "Ischemic stroke",
    "level": "Moderate",
    "prompt": "Which artery is implicated by the hyperdense vessel sign in this CT example?",
    "options": [
      "Middle cerebral artery",
      "Posterior inferior cerebellar artery",
      "Anterior cerebral artery",
      "Basilar artery"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Dens_media_sign_mit_Mediainfarkt_-_CCT_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dens_media_sign_mit_Mediainfarkt_-_CCT_001.jpg",
      "alt": "Medical reference image",
      "filename": "Dens media sign mit Mediainfarkt - CCT 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/03/Dens_media_sign_mit_Mediainfarkt_-_CCT_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A hyperdense MCA can reflect acute intraluminal thrombus.",
      "details": [
        "Early infarction may cause loss of gray-white differentiation.",
        "CT angiography identifies the occlusion and informs reperfusion evaluation."
      ],
      "whyOthers": [
        {
          "option": "Posterior inferior cerebellar artery",
          "reason": "Supplies the inferior cerebellum and lateral medulla."
        },
        {
          "option": "Anterior cerebral artery",
          "reason": "Supplies much of the medial frontal and parietal surfaces."
        },
        {
          "option": "Basilar artery",
          "reason": "Lies along the ventral brainstem."
        }
      ],
      "ruleOut": [
        "Posterior inferior cerebellar artery: Supplies the inferior cerebellum and lateral medulla.",
        "Anterior cerebral artery: Supplies much of the medial frontal and parietal surfaces.",
        "Basilar artery: Lies along the ventral brainstem."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0086",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900081",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain tumors",
    "chapter": "Brain tumors",
    "level": "Moderate",
    "prompt": "Which high-grade glial tumor is most consistent with the irregular enhancing intra-axial mass?",
    "options": [
      "Glioblastoma",
      "Pituitary microadenoma",
      "Meningioma",
      "Arachnoid cyst"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Glioblastoma_multiforme_-_MRT_T1KM_ax.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Glioblastoma_multiforme_-_MRT_T1KM_ax.jpg",
      "alt": "Medical reference image",
      "filename": "Glioblastoma multiforme - MRT T1KM ax.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Glioblastoma_multiforme_-_MRT_T1KM_ax.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An irregular necrotic enhancing infiltrative mass is compatible with glioblastoma.",
      "details": [
        "Peritumoral T2/FLAIR signal can contain both edema and infiltrating tumor.",
        "Definitive classification requires integrated histologic and molecular testing."
      ],
      "whyOthers": [
        {
          "option": "Pituitary microadenoma",
          "reason": "Is confined to the sellar region."
        },
        {
          "option": "Meningioma",
          "reason": "Is typically extra-axial and dural based."
        },
        {
          "option": "Arachnoid cyst",
          "reason": "Follows CSF signal and does not show solid enhancement."
        }
      ],
      "ruleOut": [
        "Pituitary microadenoma: Is confined to the sellar region.",
        "Meningioma: Is typically extra-axial and dural based.",
        "Arachnoid cyst: Follows CSF signal and does not show solid enhancement."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0087",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900082",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Extra-axial tumors",
    "chapter": "Extra-axial tumors",
    "level": "Moderate",
    "prompt": "What is the most likely diagnosis of this tentorial dural-based lesion?",
    "options": [
      "Vestibular schwannoma",
      "Ependymoma",
      "Meningioma",
      "Glioblastoma"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/30/Meningeom_am_Tentorium_mit_dural_tail_53W_-_MR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Meningeom_am_Tentorium_mit_dural_tail_53W_-_MR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Meningeom am Tentorium mit dural tail 53W - MR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/30/Meningeom_am_Tentorium_mit_dural_tail_53W_-_MR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A dural-based enhancing lesion with a dural tail supports meningioma.",
      "details": [
        "A dural tail is supportive but not entirely specific.",
        "Adjacent venous sinus involvement can affect operative planning."
      ],
      "whyOthers": [
        {
          "option": "Vestibular schwannoma",
          "reason": "Usually centers on the internal auditory canal."
        },
        {
          "option": "Ependymoma",
          "reason": "Often relates to a ventricular surface."
        },
        {
          "option": "Glioblastoma",
          "reason": "Typically originates within brain parenchyma."
        }
      ],
      "ruleOut": [
        "Vestibular schwannoma: Usually centers on the internal auditory canal.",
        "Ependymoma: Often relates to a ventricular surface.",
        "Glioblastoma: Typically originates within brain parenchyma."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0088",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900083",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Demyelination",
    "chapter": "Demyelination",
    "level": "Moderate",
    "prompt": "Which demyelinating condition is suggested by this characteristic white matter lesion distribution?",
    "options": [
      "Normal pressure hydrocephalus",
      "Pituitary adenoma",
      "Acute epidural hematoma",
      "Multiple sclerosis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/MSMRI.png/500px-MSMRI.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:MSMRI.png",
      "alt": "Medical reference image",
      "filename": "MSMRI.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5d/MSMRI.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Multifocal white matter plaques in typical locations support multiple sclerosis.",
      "details": [
        "Periventricular, juxtacortical, infratentorial and spinal lesions contribute to dissemination in space.",
        "Clinical and temporal evidence are required for diagnostic criteria."
      ],
      "whyOthers": [
        {
          "option": "Normal pressure hydrocephalus",
          "reason": "Primarily shows ventriculomegaly."
        },
        {
          "option": "Pituitary adenoma",
          "reason": "Is a sellar lesion."
        },
        {
          "option": "Acute epidural hematoma",
          "reason": "Is an extra-axial blood collection."
        }
      ],
      "ruleOut": [
        "Normal pressure hydrocephalus: Primarily shows ventriculomegaly.",
        "Pituitary adenoma: Is a sellar lesion.",
        "Acute epidural hematoma: Is an extra-axial blood collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0089",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900084",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Cerebellopontine angle",
    "chapter": "Cerebellopontine angle",
    "level": "Moderate",
    "prompt": "Which tumor is favored by the enhancing mass in the internal auditory canal region?",
    "options": [
      "Pituitary adenoma",
      "Craniopharyngioma",
      "Glioblastoma",
      "Vestibular schwannoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/37/Akustikus-Schwannon_rechts_MRT_T1KM_axial_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Akustikus-Schwannon_rechts_MRT_T1KM_axial_001.jpg",
      "alt": "Medical reference image",
      "filename": "Akustikus-Schwannon rechts MRT T1KM axial 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/37/Akustikus-Schwannon_rechts_MRT_T1KM_axial_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A lesion centered on the internal auditory canal and CPA favors vestibular schwannoma.",
      "details": [
        "It arises from Schwann cells of the vestibular nerve.",
        "Bilateral vestibular schwannomas suggest NF2-related schwannomatosis."
      ],
      "whyOthers": [
        {
          "option": "Pituitary adenoma",
          "reason": "Originates in the sella."
        },
        {
          "option": "Craniopharyngioma",
          "reason": "Typically has a suprasellar epicenter."
        },
        {
          "option": "Glioblastoma",
          "reason": "Usually presents as an intra-axial hemispheric mass."
        }
      ],
      "ruleOut": [
        "Pituitary adenoma: Originates in the sella.",
        "Craniopharyngioma: Typically has a suprasellar epicenter.",
        "Glioblastoma: Usually presents as an intra-axial hemispheric mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0090",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900085",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Infection",
    "chapter": "Infection",
    "level": "Moderate",
    "prompt": "In a febrile patient with focal neurologic signs, which diagnosis is favored by this ring-enhancing lesion?",
    "options": [
      "Brain abscess",
      "Normal choroid plexus",
      "Arachnoid cyst",
      "Acute subdural hematoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Brain_abscess_-_MRI_T1_KM_axial.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Brain_abscess_-_MRI_T1_KM_axial.jpg",
      "alt": "Medical reference image",
      "filename": "Brain abscess - MRI T1 KM axial.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Brain_abscess_-_MRI_T1_KM_axial.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A ring-enhancing lesion with surrounding inflammatory edema can represent an abscess.",
      "details": [
        "Central restricted diffusion on DWI is a useful discriminator from many necrotic tumors.",
        "Microbiologic diagnosis and source investigation guide antimicrobial treatment."
      ],
      "whyOthers": [
        {
          "option": "Normal choroid plexus",
          "reason": "Is intraventricular and physiologic."
        },
        {
          "option": "Arachnoid cyst",
          "reason": "Should not have an enhancing inflammatory capsule."
        },
        {
          "option": "Acute subdural hematoma",
          "reason": "Is a crescentic extra-axial collection."
        }
      ],
      "ruleOut": [
        "Normal choroid plexus: Is intraventricular and physiologic.",
        "Arachnoid cyst: Should not have an enhancing inflammatory capsule.",
        "Acute subdural hematoma: Is a crescentic extra-axial collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0091",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900086",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Orbital trauma",
    "chapter": "Orbital trauma",
    "level": "Moderate",
    "prompt": "Which orbital wall is disrupted with downward displacement of orbital tissue?",
    "options": [
      "Lateral orbital wall",
      "Orbital roof",
      "Orbital floor",
      "Medial orbital wall only"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Blow-out_Fracture_des_Orbitabodens_rechts_14W_-_CR_und_CT_coronar_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Blow-out_Fracture_des_Orbitabodens_rechts_14W_-_CR_und_CT_coronar_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Blow-out Fracture des Orbitabodens rechts 14W - CR und CT coronar - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/07/Blow-out_Fracture_des_Orbitabodens_rechts_14W_-_CR_und_CT_coronar_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The inferior orbital wall defect is a blowout fracture.",
      "details": [
        "The inferior rectus or adjacent soft tissue may be trapped.",
        "Clinical motility assessment is necessary because CT appearance alone cannot establish entrapment."
      ],
      "whyOthers": [
        {
          "option": "Lateral orbital wall",
          "reason": "Is formed mainly by the zygoma and sphenoid."
        },
        {
          "option": "Orbital roof",
          "reason": "Would displace toward the anterior cranial fossa."
        },
        {
          "option": "Medial orbital wall only",
          "reason": "Communicates with the ethmoid air cells rather than the maxillary sinus."
        }
      ],
      "ruleOut": [
        "Lateral orbital wall: Is formed mainly by the zygoma and sphenoid.",
        "Orbital roof: Would displace toward the anterior cranial fossa.",
        "Medial orbital wall only: Communicates with the ethmoid air cells rather than the maxillary sinus."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0092",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900087",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Adnexal masses",
    "chapter": "Adnexal masses",
    "level": "Moderate",
    "prompt": "Which diagnosis is favored by the fat-containing ovarian lesion in this CT?",
    "options": [
      "Endometrioma",
      "Hydrosalpinx",
      "Simple follicular cyst",
      "Mature cystic teratoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Reifes_zystisches_Teratom_des_Ovars_Dermoidzyste_46W_-_CT_axial_KM_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reifes_zystisches_Teratom_des_Ovars_Dermoidzyste_46W_-_CT_axial_KM_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Reifes zystisches Teratom des Ovars Dermoidzyste 46W - CT axial KM - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/0d/Reifes_zystisches_Teratom_des_Ovars_Dermoidzyste_46W_-_CT_axial_KM_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Macroscopic fat in an ovarian mass strongly suggests a mature cystic teratoma.",
      "details": [
        "Teeth, bone or a Rokitansky nodule may be present.",
        "Adnexal torsion is an important complication."
      ],
      "whyOthers": [
        {
          "option": "Endometrioma",
          "reason": "Contains blood products rather than macroscopic fat."
        },
        {
          "option": "Hydrosalpinx",
          "reason": "Is a dilated fluid-filled tube."
        },
        {
          "option": "Simple follicular cyst",
          "reason": "Contains simple fluid rather than fat and calcification."
        }
      ],
      "ruleOut": [
        "Endometrioma: Contains blood products rather than macroscopic fat.",
        "Hydrosalpinx: Is a dilated fluid-filled tube.",
        "Simple follicular cyst: Contains simple fluid rather than fat and calcification."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0093",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900088",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Obstetric imaging",
    "subtopic": "Gestational trophoblastic disease",
    "chapter": "Gestational trophoblastic disease",
    "level": "Moderate",
    "prompt": "Which pregnancy-related condition best explains the abnormal multicystic intrauterine tissue?",
    "options": [
      "Normal singleton pregnancy",
      "Ectopic pregnancy",
      "Hydatidiform mole",
      "Placenta previa"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Molar_pregnancy.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Molar_pregnancy.jpg",
      "alt": "Medical reference image",
      "filename": "Molar pregnancy.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Molar_pregnancy.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Numerous cystic spaces within abnormal trophoblastic tissue suggest molar pregnancy.",
      "details": [
        "Quantitative hCG and pathology help classify the lesion.",
        "Post-evacuation hCG surveillance is essential to detect persistent disease."
      ],
      "whyOthers": [
        {
          "option": "Normal singleton pregnancy",
          "reason": "Would show expected gestational structures."
        },
        {
          "option": "Ectopic pregnancy",
          "reason": "Is implanted outside the normal endometrial cavity."
        },
        {
          "option": "Placenta previa",
          "reason": "Describes placental location rather than diffuse vesicular change."
        }
      ],
      "ruleOut": [
        "Normal singleton pregnancy: Would show expected gestational structures.",
        "Ectopic pregnancy: Is implanted outside the normal endometrial cavity.",
        "Placenta previa: Describes placental location rather than diffuse vesicular change."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0094",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900089",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Adnexal cysts",
    "chapter": "Adnexal cysts",
    "level": "Moderate",
    "prompt": "Which functional ovarian lesion is favored by the internal reticular echoes of this ultrasound example?",
    "options": [
      "Hemorrhagic ovarian cyst",
      "Solid fibroma",
      "Simple cyst",
      "Hydrosalpinx"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/40/Hemorrhagic_ovarian_cyst.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hemorrhagic_ovarian_cyst.jpg",
      "alt": "Medical reference image",
      "filename": "Hemorrhagic ovarian cyst.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/40/Hemorrhagic_ovarian_cyst.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Fibrin strands and retracting clot can produce a lacy internal appearance.",
      "details": [
        "Clot should lack internal vascular flow on Doppler.",
        "Follow-up depends on age, size, symptoms and imaging confidence."
      ],
      "whyOthers": [
        {
          "option": "Solid fibroma",
          "reason": "Is a solid stromal tumor."
        },
        {
          "option": "Simple cyst",
          "reason": "Is typically entirely anechoic."
        },
        {
          "option": "Hydrosalpinx",
          "reason": "Has a tubular configuration."
        }
      ],
      "ruleOut": [
        "Solid fibroma: Is a solid stromal tumor.",
        "Simple cyst: Is typically entirely anechoic.",
        "Hydrosalpinx: Has a tubular configuration."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0095",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900090",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Mullerian anomalies",
    "chapter": "Mullerian anomalies",
    "level": "Moderate",
    "prompt": "Which uterine anomaly is most consistent with the divided uterine configuration and external fundal cleft?",
    "options": [
      "Unicornuate uterus",
      "Arcuate uterus",
      "Bicornuate uterus",
      "Septate uterus"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Uterus_bicornis_bicollis_mit_gemeinsamer_Portiooeffnung_31W_-_MR_T2_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Uterus_bicornis_bicollis_mit_gemeinsamer_Portiooeffnung_31W_-_MR_T2_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Uterus bicornis bicollis mit gemeinsamer Portiooeffnung 31W - MR T2 - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Uterus_bicornis_bicollis_mit_gemeinsamer_Portiooeffnung_31W_-_MR_T2_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A deep external fundal cleft supports a fusion anomaly such as bicornuate uterus.",
      "details": [
        "MRI evaluates both internal cavities and external fundal contour.",
        "Associated cervical and renal anomalies may warrant assessment."
      ],
      "whyOthers": [
        {
          "option": "Unicornuate uterus",
          "reason": "Has a single developed hemiuterus."
        },
        {
          "option": "Arcuate uterus",
          "reason": "Has a shallow internal fundal indentation."
        },
        {
          "option": "Septate uterus",
          "reason": "Usually retains a relatively normal external fundal contour."
        }
      ],
      "ruleOut": [
        "Unicornuate uterus: Has a single developed hemiuterus.",
        "Arcuate uterus: Has a shallow internal fundal indentation.",
        "Septate uterus: Usually retains a relatively normal external fundal contour."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0096",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900091",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Appendix",
    "chapter": "Appendix",
    "level": "Moderate",
    "prompt": "In a patient with right iliac fossa pain, which diagnosis is favored by the abnormal tubular structure shown?",
    "options": [
      "Intussusception",
      "Cholecystitis",
      "Hydronephrosis",
      "Acute appendicitis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/03/Appendizitis_Sonographie.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Appendizitis_Sonographie.jpg",
      "alt": "Medical reference image",
      "filename": "Appendizitis Sonographie.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/03/Appendizitis_Sonographie.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An enlarged inflamed appendix on ultrasound supports appendicitis.",
      "details": [
        "Noncompressibility and periappendiceal inflammatory change add confidence.",
        "Nonvisualization alone does not exclude the disease."
      ],
      "whyOthers": [
        {
          "option": "Intussusception",
          "reason": "Produces a bowel-within-bowel mass."
        },
        {
          "option": "Cholecystitis",
          "reason": "Involves the gallbladder."
        },
        {
          "option": "Hydronephrosis",
          "reason": "Involves the renal collecting system."
        }
      ],
      "ruleOut": [
        "Intussusception: Produces a bowel-within-bowel mass.",
        "Cholecystitis: Involves the gallbladder.",
        "Hydronephrosis: Involves the renal collecting system."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0097",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900092",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Pancreas",
    "chapter": "Pancreas",
    "level": "Moderate",
    "prompt": "Which inflammatory process accounts for the pancreatic and peripancreatic abnormality?",
    "options": [
      "Acute pancreatitis",
      "Pancreatic lipoma",
      "Splenic infarction",
      "Chronic calcific pancreatitis alone"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Akute_exsudative_Pankreatitis_-_CT_axial.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Akute_exsudative_Pankreatitis_-_CT_axial.jpg",
      "alt": "Medical reference image",
      "filename": "Akute exsudative Pankreatitis - CT axial.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Akute_exsudative_Pankreatitis_-_CT_axial.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Pancreatic edema and peripancreatic inflammation support acute pancreatitis.",
      "details": [
        "Contrast enhancement helps assess necrosis when indicated.",
        "Early CT may underestimate necrosis and is not required for every uncomplicated case."
      ],
      "whyOthers": [
        {
          "option": "Pancreatic lipoma",
          "reason": "Is a focal fat-containing mass."
        },
        {
          "option": "Splenic infarction",
          "reason": "Centers on the spleen."
        },
        {
          "option": "Chronic calcific pancreatitis alone",
          "reason": "Typically shows calcifications and ductal changes."
        }
      ],
      "ruleOut": [
        "Pancreatic lipoma: Is a focal fat-containing mass.",
        "Splenic infarction: Centers on the spleen.",
        "Chronic calcific pancreatitis alone: Typically shows calcifications and ductal changes."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0098",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900093",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Liver tumors",
    "chapter": "Liver tumors",
    "level": "Moderate",
    "prompt": "In this cirrhotic liver, which primary malignancy is favored by the multiphasic enhancement pattern?",
    "options": [
      "Focal fatty change",
      "Hepatocellular carcinoma",
      "Simple cyst",
      "Typical hemangioma"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Arterial_and_portal_venous_phase_CT_of_cirrhosis_and_hepatocellular_carcinoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arterial_and_portal_venous_phase_CT_of_cirrhosis_and_hepatocellular_carcinoma.jpg",
      "alt": "Medical reference image",
      "filename": "Arterial and portal venous phase CT of cirrhosis and hepatocellular carcinoma.jpg",
      "author": "Kristie Guite, Louis Hinshaw and Fred Lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/d6/Arterial_and_portal_venous_phase_CT_of_cirrhosis_and_hepatocellular_carcinoma.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Arterial hyperenhancement and subsequent washout in an at-risk liver favor HCC.",
      "details": [
        "Noninvasive diagnosis depends on lesion size and specific criteria in the appropriate population.",
        "MRI or multiphasic CT evaluates additional lesions and vascular invasion."
      ],
      "whyOthers": [
        {
          "option": "Focal fatty change",
          "reason": "Does not behave like a discrete enhancing tumor."
        },
        {
          "option": "Simple cyst",
          "reason": "Does not enhance."
        },
        {
          "option": "Typical hemangioma",
          "reason": "Usually has peripheral nodular enhancement with progressive fill-in."
        }
      ],
      "ruleOut": [
        "Focal fatty change: Does not behave like a discrete enhancing tumor.",
        "Simple cyst: Does not enhance.",
        "Typical hemangioma: Usually has peripheral nodular enhancement with progressive fill-in."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0099",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900094",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Renal tumors",
    "chapter": "Renal tumors",
    "level": "Moderate",
    "prompt": "Which renal neoplasm is most concerning in this complex cystic renal mass?",
    "options": [
      "Renal artery stenosis",
      "Simple renal cyst",
      "Hydronephrosis",
      "Cystic renal cell carcinoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Zystoides_Nierenzellkarzinom_73W_-_CT_axial_und_coronar_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zystoides_Nierenzellkarzinom_73W_-_CT_axial_und_coronar_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Zystoides Nierenzellkarzinom 73W - CT axial und coronar KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Zystoides_Nierenzellkarzinom_73W_-_CT_axial_und_coronar_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Enhancing tissue or irregular complex architecture within a renal cystic mass raises concern for malignancy.",
      "details": [
        "Bosniak classification uses enhancing septa, walls and nodules.",
        "Histology and staging determine definitive management."
      ],
      "whyOthers": [
        {
          "option": "Renal artery stenosis",
          "reason": "Is a vascular narrowing, not a cystic mass."
        },
        {
          "option": "Simple renal cyst",
          "reason": "Has no enhancing solid component."
        },
        {
          "option": "Hydronephrosis",
          "reason": "Follows the collecting system."
        }
      ],
      "ruleOut": [
        "Renal artery stenosis: Is a vascular narrowing, not a cystic mass.",
        "Simple renal cyst: Has no enhancing solid component.",
        "Hydronephrosis: Follows the collecting system."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0100",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900095",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Inflammatory bowel disease",
    "chapter": "Inflammatory bowel disease",
    "level": "Moderate",
    "prompt": "Which chronic inflammatory bowel disorder is most consistent with the terminal ileal abnormality?",
    "options": [
      "Ulcerative colitis",
      "Achalasia",
      "Pyloric stenosis",
      "Crohn disease"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Ileitis_terminalis_bei_langjaehrigem_Morbus_Crohn_63W_-_CT_und_MRT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ileitis_terminalis_bei_langjaehrigem_Morbus_Crohn_63W_-_CT_und_MRT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Ileitis terminalis bei langjaehrigem Morbus Crohn 63W - CT und MRT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e9/Ileitis_terminalis_bei_langjaehrigem_Morbus_Crohn_63W_-_CT_und_MRT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Terminal ileal mural inflammation is a common manifestation of Crohn disease.",
      "details": [
        "Transmural disease can lead to strictures, fistulas and abscesses.",
        "MR enterography helps assess extent without ionizing radiation."
      ],
      "whyOthers": [
        {
          "option": "Ulcerative colitis",
          "reason": "Primarily affects the colon in a continuous pattern."
        },
        {
          "option": "Achalasia",
          "reason": "Involves esophageal motility."
        },
        {
          "option": "Pyloric stenosis",
          "reason": "Involves the gastric outlet."
        }
      ],
      "ruleOut": [
        "Ulcerative colitis: Primarily affects the colon in a continuous pattern.",
        "Achalasia: Involves esophageal motility.",
        "Pyloric stenosis: Involves the gastric outlet."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0101",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900096",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Colon",
    "chapter": "Colon",
    "level": "Moderate",
    "prompt": "What colonic inflammatory diagnosis best fits the CT abnormality in this patient?",
    "options": [
      "Uncomplicated diverticulosis",
      "Acute diverticulitis",
      "Acute appendicitis",
      "Intussusception"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Divertikulitis_mit_gedeckter_Perforation_AWMF_2a_58M_-_CT_coronar_KM_pv_-_001.jpg/960px-Divertikulitis_mit_gedeckter_Perforation_AWMF_2a_58M_-_CT_coronar_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Divertikulitis_mit_gedeckter_Perforation_AWMF_2a_58M_-_CT_coronar_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Divertikulitis mit gedeckter Perforation AWMF 2a 58M - CT coronar KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/99/Divertikulitis_mit_gedeckter_Perforation_AWMF_2a_58M_-_CT_coronar_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Inflammation around colonic diverticula favors diverticulitis.",
      "details": [
        "Extraluminal gas or abscess may indicate complicated disease.",
        "CT evaluates extent and possible alternative diagnoses."
      ],
      "whyOthers": [
        {
          "option": "Uncomplicated diverticulosis",
          "reason": "Lacks surrounding inflammatory changes."
        },
        {
          "option": "Acute appendicitis",
          "reason": "Centers on the appendix."
        },
        {
          "option": "Intussusception",
          "reason": "Shows telescoped bowel."
        }
      ],
      "ruleOut": [
        "Uncomplicated diverticulosis: Lacks surrounding inflammatory changes.",
        "Acute appendicitis: Centers on the appendix.",
        "Intussusception: Shows telescoped bowel."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0102",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900097",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Bowel obstruction",
    "chapter": "Bowel obstruction",
    "level": "Moderate",
    "prompt": "Which mechanism of bowel obstruction is illustrated by these complementary images?",
    "options": [
      "Sigmoid volvulus",
      "Adhesional obstruction",
      "Paralytic ileus",
      "Gallstone ileus"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Gallensteinileus_86M_-_CR_und_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gallensteinileus_86M_-_CR_und_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Gallensteinileus 86M - CR und CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Gallensteinileus_86M_-_CR_und_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An ectopic gallstone with bowel obstruction supports gallstone ileus.",
      "details": [
        "Pneumobilia, obstruction and ectopic calculus form Rigler's triad.",
        "A biliary-enteric fistula commonly permits passage of the stone."
      ],
      "whyOthers": [
        {
          "option": "Sigmoid volvulus",
          "reason": "Results from twisting of the sigmoid mesentery."
        },
        {
          "option": "Adhesional obstruction",
          "reason": "Does not account for an ectopic obstructing gallstone."
        },
        {
          "option": "Paralytic ileus",
          "reason": "Lacks a focal mechanical obstructing lesion."
        }
      ],
      "ruleOut": [
        "Sigmoid volvulus: Results from twisting of the sigmoid mesentery.",
        "Adhesional obstruction: Does not account for an ectopic obstructing gallstone.",
        "Paralytic ileus: Lacks a focal mechanical obstructing lesion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0103",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900098",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Trauma",
    "chapter": "Trauma",
    "level": "Moderate",
    "prompt": "Which solid organ injury is shown on this post-trauma CT?",
    "options": [
      "Pancreatic pseudocyst",
      "Renal infarct",
      "Hepatic laceration",
      "Splenic laceration or rupture"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Milzruptur_-_Computertomographie_coronar_-_pv-Kontrastphase_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Milzruptur_-_Computertomographie_coronar_-_pv-Kontrastphase_001.jpg",
      "alt": "Medical reference image",
      "filename": "Milzruptur - Computertomographie coronar - pv-Kontrastphase 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Milzruptur_-_Computertomographie_coronar_-_pv-Kontrastphase_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Disruption of splenic parenchyma after trauma indicates splenic injury.",
      "details": [
        "Hemoperitoneum and active contrast extravasation affect assessment.",
        "Hemodynamic status is central to management decisions."
      ],
      "whyOthers": [
        {
          "option": "Pancreatic pseudocyst",
          "reason": "Is a fluid collection associated with pancreatic injury or inflammation."
        },
        {
          "option": "Renal infarct",
          "reason": "Produces renal perfusion defects."
        },
        {
          "option": "Hepatic laceration",
          "reason": "Involves the liver in the right upper abdomen."
        }
      ],
      "ruleOut": [
        "Pancreatic pseudocyst: Is a fluid collection associated with pancreatic injury or inflammation.",
        "Renal infarct: Produces renal perfusion defects.",
        "Hepatic laceration: Involves the liver in the right upper abdomen."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0104",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900099",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Bowel ischemia",
    "chapter": "Bowel ischemia",
    "level": "Moderate",
    "prompt": "In a patient with severe acute abdominal pain, which diagnosis is particularly concerning given the intramural and portal venous gas?",
    "options": [
      "Isolated cholelithiasis",
      "Bowel ischemia",
      "Simple constipation",
      "Uncomplicated gastroesophageal reflux"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Darmischaemie_mit_Pneumatosis_und_portalvenoesem_Gas_86M_-_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Darmischaemie_mit_Pneumatosis_und_portalvenoesem_Gas_86M_-_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Darmischaemie mit Pneumatosis und portalvenoesem Gas 86M - CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/d0/Darmischaemie_mit_Pneumatosis_und_portalvenoesem_Gas_86M_-_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Pneumatosis with portal venous gas in an acutely ill patient raises concern for ischemic bowel.",
      "details": [
        "These findings are not invariably synonymous with irreversible necrosis.",
        "Vascular patency, enhancement and clinical status guide emergency assessment."
      ],
      "whyOthers": [
        {
          "option": "Isolated cholelithiasis",
          "reason": "Does not explain bowel-wall and portal venous gas."
        },
        {
          "option": "Simple constipation",
          "reason": "Does not usually cause this combination."
        },
        {
          "option": "Uncomplicated gastroesophageal reflux",
          "reason": "Is unrelated to mesenteric perfusion."
        }
      ],
      "ruleOut": [
        "Isolated cholelithiasis: Does not explain bowel-wall and portal venous gas.",
        "Simple constipation: Does not usually cause this combination.",
        "Uncomplicated gastroesophageal reflux: Is unrelated to mesenteric perfusion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0105",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900100",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Pulmonary vascular disease",
    "chapter": "Pulmonary vascular disease",
    "level": "Moderate",
    "prompt": "What is the vascular diagnosis demonstrated near the pulmonary arterial bifurcation?",
    "options": [
      "Aortic dissection",
      "Pericardial effusion",
      "Saddle pulmonary embolism",
      "Pulmonary edema"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Reitender_Thrombus_bei_Lungenembolie_-_CT_-_axial_-_010.jpg/330px-Reitender_Thrombus_bei_Lungenembolie_-_CT_-_axial_-_010.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Reitender_Thrombus_bei_Lungenembolie_-_CT_-_axial_-_010.jpg",
      "alt": "Medical reference image",
      "filename": "Reitender Thrombus bei Lungenembolie - CT - axial - 010.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/78/Reitender_Thrombus_bei_Lungenembolie_-_CT_-_axial_-_010.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A thrombus straddling the main pulmonary arterial bifurcation constitutes a saddle embolus.",
      "details": [
        "Clot location alone does not determine hemodynamic severity.",
        "Right ventricular strain and clinical status are used for risk assessment."
      ],
      "whyOthers": [
        {
          "option": "Aortic dissection",
          "reason": "Involves the aortic lumen."
        },
        {
          "option": "Pericardial effusion",
          "reason": "Is fluid within the pericardial sac."
        },
        {
          "option": "Pulmonary edema",
          "reason": "Is a parenchymal fluid process."
        }
      ],
      "ruleOut": [
        "Aortic dissection: Involves the aortic lumen.",
        "Pericardial effusion: Is fluid within the pericardial sac.",
        "Pulmonary edema: Is a parenchymal fluid process."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0106",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900101",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Cardiovascular imaging",
    "subtopic": "Aorta",
    "chapter": "Aorta",
    "level": "Moderate",
    "prompt": "Which diagnosis explains the divided aortic lumen on this contrast CT?",
    "options": [
      "Pulmonary embolism",
      "Aortic coarctation",
      "Uncomplicated aortic aneurysm",
      "Aortic dissection"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/12/DissectionCT.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:DissectionCT.png",
      "alt": "Medical reference image",
      "filename": "DissectionCT.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/12/DissectionCT.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An intimal flap separating true and false lumina indicates dissection.",
      "details": [
        "Ascending aortic involvement defines Stanford type A.",
        "Assess branch-vessel involvement and signs of rupture."
      ],
      "whyOthers": [
        {
          "option": "Pulmonary embolism",
          "reason": "Involves pulmonary arteries."
        },
        {
          "option": "Aortic coarctation",
          "reason": "Produces a localized congenital narrowing."
        },
        {
          "option": "Uncomplicated aortic aneurysm",
          "reason": "Has no separate true and false lumen."
        }
      ],
      "ruleOut": [
        "Pulmonary embolism: Involves pulmonary arteries.",
        "Aortic coarctation: Produces a localized congenital narrowing.",
        "Uncomplicated aortic aneurysm: Has no separate true and false lumen."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0107",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900102",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Interstitial lung disease",
    "chapter": "Interstitial lung disease",
    "level": "Moderate",
    "prompt": "Which fibrotic CT pattern is most likely in this example?",
    "options": [
      "Acute lobar pneumonia",
      "Usual interstitial pneumonia pattern",
      "Miliary nodules",
      "Lymphangioleiomyomatosis"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b9/CT_scan_in_usual_interstitial_pneumonia_(UIP).jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:CT_scan_in_usual_interstitial_pneumonia_(UIP).jpg",
      "alt": "Medical reference image",
      "filename": "CT scan in usual interstitial pneumonia (UIP).jpg",
      "author": "Yale Rosen",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b9/CT_scan_in_usual_interstitial_pneumonia_(UIP).jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Subpleural basal fibrosis with honeycombing is characteristic of a UIP pattern.",
      "details": [
        "Traction bronchiectasis may accompany fibrotic architectural distortion.",
        "UIP is a pattern; clinical assessment is necessary before diagnosing idiopathic pulmonary fibrosis."
      ],
      "whyOthers": [
        {
          "option": "Acute lobar pneumonia",
          "reason": "Produces focal air-space consolidation."
        },
        {
          "option": "Miliary nodules",
          "reason": "Produce innumerable small discrete nodules."
        },
        {
          "option": "Lymphangioleiomyomatosis",
          "reason": "Typically has diffuse thin-walled cysts."
        }
      ],
      "ruleOut": [
        "Acute lobar pneumonia: Produces focal air-space consolidation.",
        "Miliary nodules: Produce innumerable small discrete nodules.",
        "Lymphangioleiomyomatosis: Typically has diffuse thin-walled cysts."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0108",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900103",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Granulomatous disease",
    "chapter": "Granulomatous disease",
    "level": "Moderate",
    "prompt": "Which granulomatous disease best matches the combination of thoracic nodal and pulmonary findings?",
    "options": [
      "Isolated pneumothorax",
      "Acute pulmonary embolism",
      "Sarcoidosis",
      "Simple pleural effusion"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Pulmonale_und_mediastinale_Sarkoidose_41W_-_CR_pa_und_CT_cor_und_ax_HR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pulmonale_und_mediastinale_Sarkoidose_41W_-_CR_pa_und_CT_cor_und_ax_HR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Pulmonale und mediastinale Sarkoidose 41W - CR pa und CT cor und ax HR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/3b/Pulmonale_und_mediastinale_Sarkoidose_41W_-_CR_pa_und_CT_cor_und_ax_HR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Bilateral hilar or mediastinal adenopathy with characteristic parenchymal disease favors sarcoidosis.",
      "details": [
        "Perilymphatic nodules may follow bronchovascular bundles and fissures.",
        "Infection and other causes of granulomas must be excluded when appropriate."
      ],
      "whyOthers": [
        {
          "option": "Isolated pneumothorax",
          "reason": "Does not produce nodal enlargement."
        },
        {
          "option": "Acute pulmonary embolism",
          "reason": "Is a vascular filling-defect diagnosis."
        },
        {
          "option": "Simple pleural effusion",
          "reason": "Does not explain the combined pattern."
        }
      ],
      "ruleOut": [
        "Isolated pneumothorax: Does not produce nodal enlargement.",
        "Acute pulmonary embolism: Is a vascular filling-defect diagnosis.",
        "Simple pleural effusion: Does not explain the combined pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0109",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900104",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Pleural infection",
    "chapter": "Pleural infection",
    "level": "Moderate",
    "prompt": "Which infected collection is most consistent with this contrast-enhanced thoracic CT?",
    "options": [
      "Pneumothorax",
      "Simple pulmonary nodule",
      "Intrapulmonary abscess",
      "Pleural empyema"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Pleuraempyem_mit_angrenzend_konsolidierter_Lunge_66M_-_CT_axial_KM_-_001.jpg/960px-Pleuraempyem_mit_angrenzend_konsolidierter_Lunge_66M_-_CT_axial_KM_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pleuraempyem_mit_angrenzend_konsolidierter_Lunge_66M_-_CT_axial_KM_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Pleuraempyem mit angrenzend konsolidierter Lunge 66M - CT axial KM - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/0c/Pleuraempyem_mit_angrenzend_konsolidierter_Lunge_66M_-_CT_axial_KM_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A loculated pleural collection with enhancing pleural surfaces supports empyema.",
      "details": [
        "The split pleura sign can help differentiate empyema from lung abscess.",
        "Ultrasound can assess septations and assist drainage planning."
      ],
      "whyOthers": [
        {
          "option": "Pneumothorax",
          "reason": "Contains pleural air."
        },
        {
          "option": "Simple pulmonary nodule",
          "reason": "Is a discrete parenchymal lesion."
        },
        {
          "option": "Intrapulmonary abscess",
          "reason": "Centers within lung parenchyma rather than the pleural space."
        }
      ],
      "ruleOut": [
        "Pneumothorax: Contains pleural air.",
        "Simple pulmonary nodule: Is a discrete parenchymal lesion.",
        "Intrapulmonary abscess: Centers within lung parenchyma rather than the pleural space."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0110",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900105",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Airway disease",
    "chapter": "Airway disease",
    "level": "Moderate",
    "prompt": "What chronic airway abnormality is most prominent on this CT?",
    "options": [
      "Pulmonary embolism",
      "Pleural effusion",
      "Miliary tuberculosis",
      "Bronchiectasis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Massive_Bronchiektasen_-_CT_LF_axial_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Massive_Bronchiektasen_-_CT_LF_axial_001.jpg",
      "alt": "Medical reference image",
      "filename": "Massive Bronchiektasen - CT LF axial 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4b/Massive_Bronchiektasen_-_CT_LF_axial_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Abnormally dilated bronchi that fail to taper indicate bronchiectasis.",
      "details": [
        "A bronchus larger than its accompanying artery produces a signet-ring appearance.",
        "Mucus plugging and tree-in-bud opacities may reflect associated infection."
      ],
      "whyOthers": [
        {
          "option": "Pulmonary embolism",
          "reason": "Is an intravascular defect."
        },
        {
          "option": "Pleural effusion",
          "reason": "Is a pleural fluid collection."
        },
        {
          "option": "Miliary tuberculosis",
          "reason": "Typically produces innumerable small nodules."
        }
      ],
      "ruleOut": [
        "Pulmonary embolism: Is an intravascular defect.",
        "Pleural effusion: Is a pleural fluid collection.",
        "Miliary tuberculosis: Typically produces innumerable small nodules."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0111",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900106",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Pleural malignancy",
    "chapter": "Pleural malignancy",
    "level": "Moderate",
    "prompt": "Which primary pleural malignancy is suggested by this extensive pleural-based disease pattern?",
    "options": [
      "Simple pneumothorax",
      "Malignant pleural mesothelioma",
      "Pulmonary hamartoma",
      "Central bronchial carcinoid"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Pleuramesotheliom_CT_cor.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pleuramesotheliom_CT_cor.jpg",
      "alt": "Medical reference image",
      "filename": "Pleuramesotheliom CT cor.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Pleuramesotheliom_CT_cor.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Diffuse nodular pleural thickening and encasement can suggest mesothelioma.",
      "details": [
        "Asbestos exposure is a recognized risk factor.",
        "Pleural metastases can mimic this appearance, so biopsy is required."
      ],
      "whyOthers": [
        {
          "option": "Simple pneumothorax",
          "reason": "Is a pleural air collection."
        },
        {
          "option": "Pulmonary hamartoma",
          "reason": "Usually presents as a localized intrapulmonary nodule."
        },
        {
          "option": "Central bronchial carcinoid",
          "reason": "Typically arises in an airway."
        }
      ],
      "ruleOut": [
        "Simple pneumothorax: Is a pleural air collection.",
        "Pulmonary hamartoma: Usually presents as a localized intrapulmonary nodule.",
        "Central bronchial carcinoid: Typically arises in an airway."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0112",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900107",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Cystic lung disease",
    "chapter": "Cystic lung disease",
    "level": "Moderate",
    "prompt": "In a woman with progressive dyspnea, what diagnosis is favored by the diffuse thin-walled pulmonary cysts?",
    "options": [
      "UIP pattern",
      "Lymphangioleiomyomatosis",
      "Miliary tuberculosis",
      "Centrilobular emphysema"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Lymphangioleiomyomatose_-_CT_axial_LF.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lymphangioleiomyomatose_-_CT_axial_LF.jpg",
      "alt": "Medical reference image",
      "filename": "Lymphangioleiomyomatose - CT axial LF.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Lymphangioleiomyomatose_-_CT_axial_LF.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Diffuse thin-walled cysts in the appropriate population favor LAM.",
      "details": [
        "Renal angiomyolipomas and chylous effusions may coexist.",
        "LAM can occur sporadically or with tuberous sclerosis complex."
      ],
      "whyOthers": [
        {
          "option": "UIP pattern",
          "reason": "Typically has basal subpleural fibrosis and honeycombing."
        },
        {
          "option": "Miliary tuberculosis",
          "reason": "Produces micronodules rather than diffuse cysts."
        },
        {
          "option": "Centrilobular emphysema",
          "reason": "Usually produces lucencies without distinct cyst walls."
        }
      ],
      "ruleOut": [
        "UIP pattern: Typically has basal subpleural fibrosis and honeycombing.",
        "Miliary tuberculosis: Produces micronodules rather than diffuse cysts.",
        "Centrilobular emphysema: Usually produces lucencies without distinct cyst walls."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0113",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900108",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Metabolic bone disease",
    "chapter": "Metabolic bone disease",
    "level": "Moderate",
    "prompt": "Which disorder best explains the altered trabecular architecture and sclerosis of the hemipelvis?",
    "options": [
      "Rickets",
      "Acute fracture",
      "Paget disease of bone",
      "Osteoporosis"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Morbus_Paget_des_Beckens_rechts_77W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morbus_Paget_des_Beckens_rechts_77W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Morbus Paget des Beckens rechts 77W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Morbus_Paget_des_Beckens_rechts_77W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Coarsened trabeculae and osseous enlargement favor Paget disease.",
      "details": [
        "The disease involves disordered remodeling with accelerated turnover.",
        "Serum alkaline phosphatase may reflect disease activity."
      ],
      "whyOthers": [
        {
          "option": "Rickets",
          "reason": "Affects growth plates in children."
        },
        {
          "option": "Acute fracture",
          "reason": "Does not usually cause diffuse coarse trabecular remodeling."
        },
        {
          "option": "Osteoporosis",
          "reason": "Produces generalized loss of bone density."
        }
      ],
      "ruleOut": [
        "Rickets: Affects growth plates in children.",
        "Acute fracture: Does not usually cause diffuse coarse trabecular remodeling.",
        "Osteoporosis: Produces generalized loss of bone density."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0114",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900109",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Knee ligaments",
    "chapter": "Knee ligaments",
    "level": "Moderate",
    "prompt": "Which ligament is injured in this sagittal knee MRI example?",
    "options": [
      "Medial collateral ligament",
      "Posterior cruciate ligament",
      "Patellar tendon",
      "Anterior cruciate ligament"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/bd/VKB-Riss_MRT_T1_PDW_sag.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:VKB-Riss_MRT_T1_PDW_sag.jpg",
      "alt": "Medical reference image",
      "filename": "VKB-Riss MRT T1 PDW sag.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/bd/VKB-Riss_MRT_T1_PDW_sag.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Disruption of the ACL fiber course indicates an ACL injury.",
      "details": [
        "Associated lateral compartment bone contusions may occur.",
        "MRI should also assess the menisci and other stabilizers."
      ],
      "whyOthers": [
        {
          "option": "Medial collateral ligament",
          "reason": "Is extra-articular along the medial joint."
        },
        {
          "option": "Posterior cruciate ligament",
          "reason": "Has a more posterior course within the notch."
        },
        {
          "option": "Patellar tendon",
          "reason": "Runs from the patella to the tibial tubercle."
        }
      ],
      "ruleOut": [
        "Medial collateral ligament: Is extra-articular along the medial joint.",
        "Posterior cruciate ligament: Has a more posterior course within the notch.",
        "Patellar tendon: Runs from the patella to the tibial tubercle."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0115",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900110",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Benign bone tumors",
    "chapter": "Benign bone tumors",
    "level": "Moderate",
    "prompt": "In a young patient with nocturnal pain relieved by NSAIDs, what diagnosis is favored by the small cortical nidus?",
    "options": [
      "Simple bone cyst",
      "Osteosarcoma",
      "Enchondroma",
      "Osteoid osteoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/74/Osteoidosteom_Fibula_CT_KF.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteoidosteom_Fibula_CT_KF.png",
      "alt": "Medical reference image",
      "filename": "Osteoidosteom Fibula CT KF.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/74/Osteoidosteom_Fibula_CT_KF.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A small nidus with reactive cortical sclerosis is typical of osteoid osteoma.",
      "details": [
        "CT is particularly helpful for locating the nidus.",
        "Prostaglandin production contributes to the characteristic pain response."
      ],
      "whyOthers": [
        {
          "option": "Simple bone cyst",
          "reason": "Is usually a larger intramedullary lucency."
        },
        {
          "option": "Osteosarcoma",
          "reason": "Typically has an aggressive destructive pattern."
        },
        {
          "option": "Enchondroma",
          "reason": "Is usually a medullary cartilage lesion."
        }
      ],
      "ruleOut": [
        "Simple bone cyst: Is usually a larger intramedullary lucency.",
        "Osteosarcoma: Typically has an aggressive destructive pattern.",
        "Enchondroma: Is usually a medullary cartilage lesion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0116",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900111",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Cartilage tumors",
    "chapter": "Cartilage tumors",
    "level": "Moderate",
    "prompt": "In an elderly patient with an aggressive cartilage-producing proximal femoral lesion, which diagnosis is favored?",
    "options": [
      "Chondrosarcoma",
      "Simple bone cyst",
      "Osteochondroma",
      "Osteoid osteoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/da/Chondrosarkom_proximaler_Femur_-_87jw_-_CT_und_Roe_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chondrosarkom_proximaler_Femur_-_87jw_-_CT_und_Roe_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Chondrosarkom proximaler Femur - 87jw - CT und Roe - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/da/Chondrosarkom_proximaler_Femur_-_87jw_-_CT_und_Roe_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An aggressive cartilage-matrix lesion in an older adult is concerning for chondrosarcoma.",
      "details": [
        "Deep endosteal scalloping and cortical destruction raise suspicion.",
        "Histologic and imaging correlation are needed for grading."
      ],
      "whyOthers": [
        {
          "option": "Simple bone cyst",
          "reason": "Lacks malignant cartilage matrix and aggressive features."
        },
        {
          "option": "Osteochondroma",
          "reason": "Is a surface exostosis rather than a destructive medullary lesion."
        },
        {
          "option": "Osteoid osteoma",
          "reason": "Has a small focal nidus and typically affects younger patients."
        }
      ],
      "ruleOut": [
        "Simple bone cyst: Lacks malignant cartilage matrix and aggressive features.",
        "Osteochondroma: Is a surface exostosis rather than a destructive medullary lesion.",
        "Osteoid osteoma: Has a small focal nidus and typically affects younger patients."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0117",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900112",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Cartilage tumors",
    "chapter": "Cartilage tumors",
    "level": "Moderate",
    "prompt": "Which benign medullary cartilage tumor is illustrated in this humeral radiograph?",
    "options": [
      "Ewing sarcoma",
      "Osteoid osteoma",
      "Osteochondroma",
      "Enchondroma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Enchondrom_Humerus_Roe01.jpg/500px-Enchondrom_Humerus_Roe01.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Enchondrom_Humerus_Roe01.jpg",
      "alt": "Medical reference image",
      "filename": "Enchondrom Humerus Roe01.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/27/Enchondrom_Humerus_Roe01.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A medullary cartilage lesion with nonaggressive morphology favors enchondroma.",
      "details": [
        "Ring-and-arc calcification can reflect chondroid matrix.",
        "Symptoms, growth and aggressive features prompt evaluation for atypical cartilage tumor."
      ],
      "whyOthers": [
        {
          "option": "Ewing sarcoma",
          "reason": "Usually has aggressive marrow destruction and periosteal response."
        },
        {
          "option": "Osteoid osteoma",
          "reason": "Typically contains a small cortical nidus."
        },
        {
          "option": "Osteochondroma",
          "reason": "Projects from the bone surface."
        }
      ],
      "ruleOut": [
        "Ewing sarcoma: Usually has aggressive marrow destruction and periosteal response.",
        "Osteoid osteoma: Typically contains a small cortical nidus.",
        "Osteochondroma: Projects from the bone surface."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0118",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900113",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Hip disorders",
    "chapter": "Hip disorders",
    "level": "Moderate",
    "prompt": "What disorder is suggested by the abnormal femoral head epiphysis in this child?",
    "options": [
      "Legg-Calve-Perthes disease",
      "Osgood-Schlatter disease",
      "SCFE",
      "Hip dislocation"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Morbus_Perthes_rechts_6W_-_CR_ap_-_001.jpg/960px-Morbus_Perthes_rechts_6W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morbus_Perthes_rechts_6W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Morbus Perthes rechts 6W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/33/Morbus_Perthes_rechts_6W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Avascular necrosis and remodeling of the capital femoral epiphysis are characteristic of Perthes disease.",
      "details": [
        "Early radiographs may be subtle; MRI is sensitive to ischemic changes.",
        "Age and extent of epiphyseal involvement influence prognosis."
      ],
      "whyOthers": [
        {
          "option": "Osgood-Schlatter disease",
          "reason": "Affects the tibial tubercle."
        },
        {
          "option": "SCFE",
          "reason": "Is displacement through the physis, typically in older children."
        },
        {
          "option": "Hip dislocation",
          "reason": "Shows loss of articulation."
        }
      ],
      "ruleOut": [
        "Osgood-Schlatter disease: Affects the tibial tubercle.",
        "SCFE: Is displacement through the physis, typically in older children.",
        "Hip dislocation: Shows loss of articulation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0119",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900114",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Abdominal tumors",
    "chapter": "Abdominal tumors",
    "level": "Moderate",
    "prompt": "In a young child with an adrenal-region mass, which diagnosis is the most likely correlate of this example?",
    "options": [
      "Neuroblastoma",
      "Wilms tumor",
      "Hepatoblastoma",
      "Ovarian teratoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Neuroblastoma_102.jpg/250px-Neuroblastoma_102.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Neuroblastoma_102.jpg",
      "alt": "Medical reference image",
      "filename": "Neuroblastoma 102.jpg",
      "author": "RadsWiki (radswiki.net)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/67/Neuroblastoma_102.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A pediatric adrenal or sympathetic-chain mass is characteristic of neuroblastoma.",
      "details": [
        "Calcification and vascular encasement may be seen.",
        "MIBG imaging is useful for staging many neuroblastomas."
      ],
      "whyOthers": [
        {
          "option": "Wilms tumor",
          "reason": "Typically originates within the kidney."
        },
        {
          "option": "Hepatoblastoma",
          "reason": "Arises in the liver."
        },
        {
          "option": "Ovarian teratoma",
          "reason": "Is an adnexal germ-cell tumor."
        }
      ],
      "ruleOut": [
        "Wilms tumor: Typically originates within the kidney.",
        "Hepatoblastoma: Arises in the liver.",
        "Ovarian teratoma: Is an adnexal germ-cell tumor."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0120",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900115",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Neonatal obstruction",
    "chapter": "Neonatal obstruction",
    "level": "Moderate",
    "prompt": "Which congenital obstruction is suggested by this neonatal abdominal gas pattern?",
    "options": [
      "Intussusception",
      "Hirschsprung disease",
      "Duodenal atresia",
      "Meconium ileus"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Duodenalatresie_0W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Duodenalatresie_0W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Duodenalatresie 0W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b4/Duodenalatresie_0W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The double-bubble pattern without appreciable distal gas favors complete duodenal obstruction.",
      "details": [
        "The bubbles correspond to stomach and proximal duodenum.",
        "Associated congenital anomalies including trisomy 21 should be considered."
      ],
      "whyOthers": [
        {
          "option": "Intussusception",
          "reason": "Most often occurs after the neonatal period."
        },
        {
          "option": "Hirschsprung disease",
          "reason": "Produces distal obstruction and more distal bowel distension."
        },
        {
          "option": "Meconium ileus",
          "reason": "Usually affects distal small bowel."
        }
      ],
      "ruleOut": [
        "Intussusception: Most often occurs after the neonatal period.",
        "Hirschsprung disease: Produces distal obstruction and more distal bowel distension.",
        "Meconium ileus: Usually affects distal small bowel."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0121",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900116",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Physeal trauma",
    "chapter": "Physeal trauma",
    "level": "Moderate",
    "prompt": "Which Salter-Harris type corresponds to this distal tibial fracture extending through the physis and metaphysis?",
    "options": [
      "Type III",
      "Type II",
      "Type IV",
      "Type I"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Aitken-I-Fraktur_der_distalen_Tibia_11W_-_CR_und_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Aitken-I-Fraktur_der_distalen_Tibia_11W_-_CR_und_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Aitken-I-Fraktur der distalen Tibia 11W - CR und CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Aitken-I-Fraktur_der_distalen_Tibia_11W_-_CR_und_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A metaphyseal fragment accompanying physeal disruption defines Salter-Harris II.",
      "details": [
        "The metaphyseal fragment is often called the Thurston-Holland fragment.",
        "Growth arrest risk requires appropriate follow-up."
      ],
      "whyOthers": [
        {
          "option": "Type III",
          "reason": "Extends from the physis into the epiphysis."
        },
        {
          "option": "Type IV",
          "reason": "Traverses metaphysis, physis and epiphysis."
        },
        {
          "option": "Type I",
          "reason": "Involves the physis alone."
        }
      ],
      "ruleOut": [
        "Type III: Extends from the physis into the epiphysis.",
        "Type IV: Traverses metaphysis, physis and epiphysis.",
        "Type I: Involves the physis alone."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0122",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900117",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Fat-containing lesions",
    "chapter": "Fat-containing lesions",
    "level": "Moderate",
    "prompt": "Which benign diagnosis is most likely for the large predominantly fatty breast lesion?",
    "options": [
      "Lipoma",
      "Simple cyst",
      "Invasive ductal carcinoma",
      "Fibroadenoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Grosses_Lipom_der_Mamma_50W_-_MR_axial_T2_T1FSKM_und_Mammographie_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Grosses_Lipom_der_Mamma_50W_-_MR_axial_T2_T1FSKM_und_Mammographie_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Grosses Lipom der Mamma 50W - MR axial T2 T1FSKM und Mammographie - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/49/Grosses_Lipom_der_Mamma_50W_-_MR_axial_T2_T1FSKM_und_Mammographie_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A circumscribed mass matching fat density and signal favors lipoma.",
      "details": [
        "Fat-suppressed MRI confirms the fatty composition.",
        "Atypical nonfatty nodules or thick septa require additional assessment."
      ],
      "whyOthers": [
        {
          "option": "Simple cyst",
          "reason": "Contains fluid."
        },
        {
          "option": "Invasive ductal carcinoma",
          "reason": "Usually appears as a soft-tissue mass rather than homogeneous fat."
        },
        {
          "option": "Fibroadenoma",
          "reason": "Contains fibroepithelial soft tissue rather than predominantly mature fat."
        }
      ],
      "ruleOut": [
        "Simple cyst: Contains fluid.",
        "Invasive ductal carcinoma: Usually appears as a soft-tissue mass rather than homogeneous fat.",
        "Fibroadenoma: Contains fibroepithelial soft tissue rather than predominantly mature fat."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0123",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900118",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Cystic lesions",
    "chapter": "Cystic lesions",
    "level": "Moderate",
    "prompt": "What common benign lesion may correspond to this circumscribed mammographic mass, assuming ultrasound confirms simple fluid?",
    "options": [
      "Breast cyst",
      "Spiculated carcinoma",
      "Lipoma",
      "Ductal carcinoma in situ"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Right_breast_cc_view_showing_a_large_breast_cyst.jpg/500px-Right_breast_cc_view_showing_a_large_breast_cyst.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Right_breast_cc_view_showing_a_large_breast_cyst.jpg",
      "alt": "Medical reference image",
      "filename": "Right breast cc view showing a large breast cyst.jpg",
      "author": "Cerevisae",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/80/Right_breast_cc_view_showing_a_large_breast_cyst.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A circumscribed mass can be a cyst, but mammography alone cannot establish its fluid content.",
      "details": [
        "Ultrasound confirms anechoic contents, thin wall and posterior enhancement.",
        "A typical simple cyst is a benign BI-RADS 2 finding."
      ],
      "whyOthers": [
        {
          "option": "Spiculated carcinoma",
          "reason": "Typically has irregular radiating margins."
        },
        {
          "option": "Lipoma",
          "reason": "Has fat rather than water density."
        },
        {
          "option": "Ductal carcinoma in situ",
          "reason": "Often manifests as suspicious calcifications."
        }
      ],
      "ruleOut": [
        "Spiculated carcinoma: Typically has irregular radiating margins.",
        "Lipoma: Has fat rather than water density.",
        "Ductal carcinoma in situ: Often manifests as suspicious calcifications."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0124",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900119",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Benign calcification",
    "chapter": "Benign calcification",
    "level": "Moderate",
    "prompt": "Which benign calcification category is demonstrated by the tubular parallel-track pattern?",
    "options": [
      "Milk of calcium",
      "Fine pleomorphic calcification",
      "Vascular calcification",
      "Coarse heterogeneous suspicious calcification"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Gefaesskalk_in_der_Mammographie_W_-_MG_-_001.jpg/960px-Gefaesskalk_in_der_Mammographie_W_-_MG_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gefaesskalk_in_der_Mammographie_W_-_MG_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Gefaesskalk in der Mammographie W - MG - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/81/Gefaesskalk_in_der_Mammographie_W_-_MG_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Calcification along arterial walls produces a characteristic parallel-track pattern.",
      "details": [
        "This pattern is usually not a suspicious breast cancer finding.",
        "Vascular calcifications are distinct from intraductal linear branching calcifications."
      ],
      "whyOthers": [
        {
          "option": "Milk of calcium",
          "reason": "Layers in cysts on lateral views."
        },
        {
          "option": "Fine pleomorphic calcification",
          "reason": "May indicate suspicious ductal pathology."
        },
        {
          "option": "Coarse heterogeneous suspicious calcification",
          "reason": "Has a different morphology and distribution."
        }
      ],
      "ruleOut": [
        "Milk of calcium: Layers in cysts on lateral views.",
        "Fine pleomorphic calcification: May indicate suspicious ductal pathology.",
        "Coarse heterogeneous suspicious calcification: Has a different morphology and distribution."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0125",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900120",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Benign calcification",
    "chapter": "Benign calcification",
    "level": "Moderate",
    "prompt": "What benign lesion classically develops coarse popcorn-like calcification during involution?",
    "options": [
      "Simple cyst",
      "DCIS",
      "Abscess",
      "Fibroadenoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Fibroadenome_der_Mammae_70W_-_MG_CC_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fibroadenome_der_Mammae_70W_-_MG_CC_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Fibroadenome der Mammae 70W - MG CC - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Fibroadenome_der_Mammae_70W_-_MG_CC_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Involuting fibroadenomas can develop coarse dystrophic calcifications.",
      "details": [
        "This classic morphology is usually benign.",
        "Comparison with previous mammograms helps assess stability and evolution."
      ],
      "whyOthers": [
        {
          "option": "Simple cyst",
          "reason": "Does not usually show an involuting solid popcorn matrix."
        },
        {
          "option": "DCIS",
          "reason": "Often produces fine pleomorphic or fine linear calcifications."
        },
        {
          "option": "Abscess",
          "reason": "Is usually an inflammatory fluid collection."
        }
      ],
      "ruleOut": [
        "Simple cyst: Does not usually show an involuting solid popcorn matrix.",
        "DCIS: Often produces fine pleomorphic or fine linear calcifications.",
        "Abscess: Is usually an inflammatory fluid collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0126",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900121",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Venous disorders",
    "chapter": "Venous disorders",
    "level": "Moderate",
    "prompt": "What vascular disorder is suggested by abnormal hyperdensity along the dural venous sinuses?",
    "options": [
      "Arterial MCA occlusion",
      "Meningioma",
      "Subdural hygroma",
      "Cerebral venous sinus thrombosis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Ausgedehnte_Sinusthrombose_in_der_nativen_Computertomografie_24W_-_CT_nativ_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ausgedehnte_Sinusthrombose_in_der_nativen_Computertomografie_24W_-_CT_nativ_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Ausgedehnte Sinusthrombose in der nativen Computertomografie 24W - CT nativ - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f5/Ausgedehnte_Sinusthrombose_in_der_nativen_Computertomografie_24W_-_CT_nativ_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Hyperdense venous sinus thrombus may be visible on noncontrast CT.",
      "details": [
        "CT or MR venography can confirm impaired venous opacification.",
        "Venous infarcts may cross arterial territories and may hemorrhage."
      ],
      "whyOthers": [
        {
          "option": "Arterial MCA occlusion",
          "reason": "Produces an arterial rather than sinus abnormality."
        },
        {
          "option": "Meningioma",
          "reason": "Is a focal dural mass."
        },
        {
          "option": "Subdural hygroma",
          "reason": "Is a CSF-density extra-axial collection."
        }
      ],
      "ruleOut": [
        "Arterial MCA occlusion: Produces an arterial rather than sinus abnormality.",
        "Meningioma: Is a focal dural mass.",
        "Subdural hygroma: Is a CSF-density extra-axial collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0127",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900122",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Sellar emergencies",
    "chapter": "Sellar emergencies",
    "level": "Moderate",
    "prompt": "In a patient with sudden severe headache and visual symptoms, which sellar emergency is most likely?",
    "options": [
      "Chiari I malformation",
      "Subdural hygroma",
      "Pituitary apoplexy",
      "Vestibular schwannoma"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Hypophyseninfarkt_mit_Einblutung_44W_-_MR_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hypophyseninfarkt_mit_Einblutung_44W_-_MR_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Hypophyseninfarkt mit Einblutung 44W - MR CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/60/Hypophyseninfarkt_mit_Einblutung_44W_-_MR_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Hemorrhage or infarction within the pituitary can cause acute pituitary apoplexy.",
      "details": [
        "Acute ACTH deficiency can be life-threatening.",
        "MRI better characterizes sellar contents and optic chiasm compression."
      ],
      "whyOthers": [
        {
          "option": "Chiari I malformation",
          "reason": "Involves the craniocervical junction."
        },
        {
          "option": "Subdural hygroma",
          "reason": "Is outside the sella."
        },
        {
          "option": "Vestibular schwannoma",
          "reason": "Centers in the internal auditory canal."
        }
      ],
      "ruleOut": [
        "Chiari I malformation: Involves the craniocervical junction.",
        "Subdural hygroma: Is outside the sella.",
        "Vestibular schwannoma: Centers in the internal auditory canal."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0128",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900123",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Sellar masses",
    "chapter": "Sellar masses",
    "level": "Moderate",
    "prompt": "Which common pituitary tumor is most consistent with this enlarged sellar lesion?",
    "options": [
      "Vestibular schwannoma",
      "Pituitary macroadenoma",
      "Colloid cyst",
      "Epidermoid cyst"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/18/Makroadenom_der_Hypophyse_81W_-_CT_sagittal_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Makroadenom_der_Hypophyse_81W_-_CT_sagittal_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Makroadenom der Hypophyse 81W - CT sagittal - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/18/Makroadenom_der_Hypophyse_81W_-_CT_sagittal_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A pituitary lesion at least 10 mm in size is termed a macroadenoma.",
      "details": [
        "Superior extension may compress the optic chiasm.",
        "Dedicated pituitary MRI and endocrine testing characterize the lesion."
      ],
      "whyOthers": [
        {
          "option": "Vestibular schwannoma",
          "reason": "Has a cerebellopontine angle epicenter."
        },
        {
          "option": "Colloid cyst",
          "reason": "Typically lies near the foramen of Monro."
        },
        {
          "option": "Epidermoid cyst",
          "reason": "Often occupies cisternal spaces."
        }
      ],
      "ruleOut": [
        "Vestibular schwannoma: Has a cerebellopontine angle epicenter.",
        "Colloid cyst: Typically lies near the foramen of Monro.",
        "Epidermoid cyst: Often occupies cisternal spaces."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0129",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900124",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Vascular malformations",
    "chapter": "Vascular malformations",
    "level": "Moderate",
    "prompt": "Which low-flow vascular lesion is favored by the mixed-signal appearance and hemosiderin-related susceptibility?",
    "options": [
      "Cerebral cavernous malformation",
      "Dural meningioma",
      "Arachnoid cyst",
      "Saccular aneurysm"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Kavernom_rechts_parietal_59M_-_MR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kavernom_rechts_parietal_59M_-_MR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Kavernom rechts parietal 59M - MR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a3/Kavernom_rechts_parietal_59M_-_MR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Blood products of different ages and a hemosiderin rim favor cavernous malformation.",
      "details": [
        "Susceptibility-sensitive sequences reveal additional small lesions.",
        "These low-flow lesions may be angiographically occult."
      ],
      "whyOthers": [
        {
          "option": "Dural meningioma",
          "reason": "Usually forms an enhancing dural-based mass."
        },
        {
          "option": "Arachnoid cyst",
          "reason": "Follows simple CSF signal."
        },
        {
          "option": "Saccular aneurysm",
          "reason": "Is an arterial outpouching."
        }
      ],
      "ruleOut": [
        "Dural meningioma: Usually forms an enhancing dural-based mass.",
        "Arachnoid cyst: Follows simple CSF signal.",
        "Saccular aneurysm: Is an arterial outpouching."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0130",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900125",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Thyroid",
    "chapter": "Thyroid",
    "level": "Moderate",
    "prompt": "Which thyroid malignancy is particularly concerning in a suspicious solid thyroid nodule of this type?",
    "options": [
      "Simple thyroid cyst",
      "Papillary thyroid carcinoma",
      "Parathyroid adenoma",
      "Subacute thyroiditis"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Papillaeres_Schilddruesenkarzinom_im_rechten_Lappen_40W_-_US_-_001.jpg/960px-Papillaeres_Schilddruesenkarzinom_im_rechten_Lappen_40W_-_US_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Papillaeres_Schilddruesenkarzinom_im_rechten_Lappen_40W_-_US_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Papillaeres Schilddruesenkarzinom im rechten Lappen 40W - US - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Papillaeres_Schilddruesenkarzinom_im_rechten_Lappen_40W_-_US_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Suspicious sonographic morphology can suggest papillary carcinoma, but cytology is required.",
      "details": [
        "Punctate echogenic foci, irregular margins and taller-than-wide shape increase suspicion.",
        "Risk stratification and nodule size guide FNA decisions."
      ],
      "whyOthers": [
        {
          "option": "Simple thyroid cyst",
          "reason": "Is entirely fluid without suspicious solid tissue."
        },
        {
          "option": "Parathyroid adenoma",
          "reason": "Typically arises outside the thyroid."
        },
        {
          "option": "Subacute thyroiditis",
          "reason": "Usually causes inflammatory parenchymal change."
        }
      ],
      "ruleOut": [
        "Simple thyroid cyst: Is entirely fluid without suspicious solid tissue.",
        "Parathyroid adenoma: Typically arises outside the thyroid.",
        "Subacute thyroiditis: Usually causes inflammatory parenchymal change."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0131",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900126",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Small vessel disease",
    "chapter": "Small vessel disease",
    "level": "Moderate",
    "prompt": "Which disorder is favored by a predominantly lobar distribution of susceptibility foci in an older patient?",
    "options": [
      "Cerebral amyloid angiopathy",
      "Hypertensive arteriopathy",
      "Multiple sclerosis",
      "Acute epidural hematoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Cerebrale_Amyloidangiopathie_in_der_suszeptibilitaetsgewichteten_MRI_82W_-_MR_SWI_axial_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cerebrale_Amyloidangiopathie_in_der_suszeptibilitaetsgewichteten_MRI_82W_-_MR_SWI_axial_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Cerebrale Amyloidangiopathie in der suszeptibilitaetsgewichteten MRI 82W - MR SWI axial - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Cerebrale_Amyloidangiopathie_in_der_suszeptibilitaetsgewichteten_MRI_82W_-_MR_SWI_axial_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Strictly lobar microbleeds and superficial siderosis can support cerebral amyloid angiopathy.",
      "details": [
        "Amyloid accumulates in cortical and leptomeningeal vessel walls.",
        "The condition increases risk of recurrent lobar hemorrhage."
      ],
      "whyOthers": [
        {
          "option": "Hypertensive arteriopathy",
          "reason": "More often causes deep basal ganglia, thalamic and brainstem microbleeds."
        },
        {
          "option": "Multiple sclerosis",
          "reason": "Typically produces demyelinating T2 lesions."
        },
        {
          "option": "Acute epidural hematoma",
          "reason": "Is an extra-axial collection."
        }
      ],
      "ruleOut": [
        "Hypertensive arteriopathy: More often causes deep basal ganglia, thalamic and brainstem microbleeds.",
        "Multiple sclerosis: Typically produces demyelinating T2 lesions.",
        "Acute epidural hematoma: Is an extra-axial collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0132",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900127",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Temporal bone trauma",
    "chapter": "Temporal bone trauma",
    "level": "Moderate",
    "prompt": "Which structure contains the fracture in this high-resolution CT?",
    "options": [
      "Temporal bone",
      "Mandibular symphysis",
      "Clivus only",
      "Nasal septum"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Felsenbeinlaengsfraktur_rechts_16M_-_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Felsenbeinlaengsfraktur_rechts_16M_-_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Felsenbeinlaengsfraktur rechts 16M - CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5b/Felsenbeinlaengsfraktur_rechts_16M_-_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The fracture traverses the petrous temporal bone.",
      "details": [
        "Otic capsule involvement predicts important auditory and vestibular complications.",
        "Assess the facial nerve canal and ossicular chain."
      ],
      "whyOthers": [
        {
          "option": "Mandibular symphysis",
          "reason": "Lies at the anterior mandible."
        },
        {
          "option": "Clivus only",
          "reason": "Is a central skull-base structure."
        },
        {
          "option": "Nasal septum",
          "reason": "Lies anteriorly in the nasal cavity."
        }
      ],
      "ruleOut": [
        "Mandibular symphysis: Lies at the anterior mandible.",
        "Clivus only: Is a central skull-base structure.",
        "Nasal septum: Lies anteriorly in the nasal cavity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0133",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900128",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Salivary tumors",
    "chapter": "Salivary tumors",
    "level": "Moderate",
    "prompt": "In an older man with a parotid mass, which benign tumor is suggested by this example?",
    "options": [
      "Warthin tumor",
      "Vestibular schwannoma",
      "Thyroglossal duct cyst",
      "Pituitary adenoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Warthin-Tumor_der_Parotis_85M_-_MR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Warthin-Tumor_der_Parotis_85M_-_MR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Warthin-Tumor der Parotis 85M - MR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Warthin-Tumor_der_Parotis_85M_-_MR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A parotid lesion in an older patient can represent Warthin tumor, especially with typical location and morphology.",
      "details": [
        "Warthin tumors may be bilateral or multifocal and are associated with smoking.",
        "Imaging overlap with other parotid neoplasms means tissue sampling may be needed."
      ],
      "whyOthers": [
        {
          "option": "Vestibular schwannoma",
          "reason": "Occurs at the internal auditory canal."
        },
        {
          "option": "Thyroglossal duct cyst",
          "reason": "Occurs along the midline embryonic thyroid tract."
        },
        {
          "option": "Pituitary adenoma",
          "reason": "Is a sellar lesion."
        }
      ],
      "ruleOut": [
        "Vestibular schwannoma: Occurs at the internal auditory canal.",
        "Thyroglossal duct cyst: Occurs along the midline embryonic thyroid tract.",
        "Pituitary adenoma: Is a sellar lesion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0134",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900129",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Salivary obstruction",
    "chapter": "Salivary obstruction",
    "level": "Moderate",
    "prompt": "Which diagnosis explains the calcific obstruction in the submandibular salivary system?",
    "options": [
      "Thyroiditis",
      "Sialolithiasis",
      "Tonsillitis",
      "Parotid lymphoma"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/65/Sialolithiasis_vor_allem_linke_Glandula_submandibularis_85W_-_CT_KM_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sialolithiasis_vor_allem_linke_Glandula_submandibularis_85W_-_CT_KM_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Sialolithiasis vor allem linke Glandula submandibularis 85W - CT KM - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/65/Sialolithiasis_vor_allem_linke_Glandula_submandibularis_85W_-_CT_KM_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A calcific focus along a salivary duct or gland suggests sialolithiasis.",
      "details": [
        "Submandibular stones are common because of duct anatomy and saliva characteristics.",
        "Obstruction can lead to painful swelling and secondary sialadenitis."
      ],
      "whyOthers": [
        {
          "option": "Thyroiditis",
          "reason": "Affects thyroid tissue."
        },
        {
          "option": "Tonsillitis",
          "reason": "Is mucosal inflammation rather than a salivary duct calculus."
        },
        {
          "option": "Parotid lymphoma",
          "reason": "Is a lymphoid mass, not a duct stone."
        }
      ],
      "ruleOut": [
        "Thyroiditis: Affects thyroid tissue.",
        "Tonsillitis: Is mucosal inflammation rather than a salivary duct calculus.",
        "Parotid lymphoma: Is a lymphoid mass, not a duct stone."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0135",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900130",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Myometrial disease",
    "chapter": "Myometrial disease",
    "level": "Moderate",
    "prompt": "Which uterine disorder is associated with the characteristic myometrial striations in this ultrasound?",
    "options": [
      "Hydrosalpinx",
      "Endometrioma",
      "Submucosal fibroid",
      "Adenomyosis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Linear_striations_of_adenomyosis.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Linear_striations_of_adenomyosis.jpg",
      "alt": "Medical reference image",
      "filename": "Linear striations of adenomyosis.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Linear_striations_of_adenomyosis.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Subendometrial lines and buds are among direct sonographic features of adenomyosis.",
      "details": [
        "Ectopic endometrial glands and stroma are present within myometrium.",
        "MRI may show junctional-zone abnormalities and small myometrial cysts."
      ],
      "whyOthers": [
        {
          "option": "Hydrosalpinx",
          "reason": "Is a fluid-filled fallopian tube."
        },
        {
          "option": "Endometrioma",
          "reason": "Is an ovarian blood-containing cyst."
        },
        {
          "option": "Submucosal fibroid",
          "reason": "Is usually a more discrete myometrial mass."
        }
      ],
      "ruleOut": [
        "Hydrosalpinx: Is a fluid-filled fallopian tube.",
        "Endometrioma: Is an ovarian blood-containing cyst.",
        "Submucosal fibroid: Is usually a more discrete myometrial mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0136",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900131",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Fallopian tube",
    "chapter": "Fallopian tube",
    "level": "Moderate",
    "prompt": "Which adnexal abnormality is represented by this elongated fluid-filled structure?",
    "options": [
      "Dermoid cyst",
      "Simple ovarian cyst",
      "Hydrosalpinx",
      "Uterine fibroid"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Hydrosalpinx_(left).jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hydrosalpinx_(left).jpg",
      "alt": "Medical reference image",
      "filename": "Hydrosalpinx (left).jpg",
      "author": "Ekem",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Hydrosalpinx_(left).jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A distended fluid-filled fallopian tube is a hydrosalpinx.",
      "details": [
        "Incomplete septa and waist-like indentations may help identify it.",
        "Prior pelvic inflammation is a common cause and fertility may be affected."
      ],
      "whyOthers": [
        {
          "option": "Dermoid cyst",
          "reason": "May contain fat or echogenic material."
        },
        {
          "option": "Simple ovarian cyst",
          "reason": "Is generally round or oval rather than tubular."
        },
        {
          "option": "Uterine fibroid",
          "reason": "Is a solid myometrial mass."
        }
      ],
      "ruleOut": [
        "Dermoid cyst: May contain fat or echogenic material.",
        "Simple ovarian cyst: Is generally round or oval rather than tubular.",
        "Uterine fibroid: Is a solid myometrial mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0137",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900132",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Metastases",
    "chapter": "Metastases",
    "level": "Moderate",
    "prompt": "In a patient with gastric carcinoma, what is the most likely explanation for the ovarian mass pattern?",
    "options": [
      "Uterine leiomyoma",
      "Krukenberg metastasis",
      "Endometrial polyp",
      "Functional follicular cyst"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/45/Krukenberg-Tumor_bei_Magenkarzinom_40W_-_CT_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Krukenberg-Tumor_bei_Magenkarzinom_40W_-_CT_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Krukenberg-Tumor bei Magenkarzinom 40W - CT KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/45/Krukenberg-Tumor_bei_Magenkarzinom_40W_-_CT_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Ovarian metastasis from a gastric primary is an important consideration in this setting.",
      "details": [
        "Krukenberg tumors classically contain mucin-producing signet-ring cells.",
        "Bilateral involvement is common, but imaging is not histologically definitive."
      ],
      "whyOthers": [
        {
          "option": "Uterine leiomyoma",
          "reason": "Arises from myometrium."
        },
        {
          "option": "Endometrial polyp",
          "reason": "Lies within the endometrial cavity."
        },
        {
          "option": "Functional follicular cyst",
          "reason": "Does not account for solid metastatic-type masses."
        }
      ],
      "ruleOut": [
        "Uterine leiomyoma: Arises from myometrium.",
        "Endometrial polyp: Lies within the endometrial cavity.",
        "Functional follicular cyst: Does not account for solid metastatic-type masses."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0138",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900133",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Lobar collapse",
    "chapter": "Lobar collapse",
    "level": "Moderate",
    "prompt": "Which lobe is collapsed in this chest radiograph?",
    "options": [
      "Right upper lobe",
      "Right middle lobe",
      "Left lower lobe",
      "Left upper lobe"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Oberlappenatelektase_links_pa.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oberlappenatelektase_links_pa.jpg",
      "alt": "Medical reference image",
      "filename": "Oberlappenatelektase links pa.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Oberlappenatelektase_links_pa.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The left upper lobe volume-loss pattern accounts for the opacity.",
      "details": [
        "A lucent crescent near the aortic arch can represent the Luftsichel sign.",
        "In adults, an obstructing endobronchial lesion should be considered."
      ],
      "whyOthers": [
        {
          "option": "Right upper lobe",
          "reason": "Would affect the opposite hemithorax."
        },
        {
          "option": "Right middle lobe",
          "reason": "Typically obscures the right cardiac border."
        },
        {
          "option": "Left lower lobe",
          "reason": "Often produces retrocardiac opacity with different displacement."
        }
      ],
      "ruleOut": [
        "Right upper lobe: Would affect the opposite hemithorax.",
        "Right middle lobe: Typically obscures the right cardiac border.",
        "Left lower lobe: Often produces retrocardiac opacity with different displacement."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0139",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900134",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Obstructive disease",
    "chapter": "Obstructive disease",
    "level": "Moderate",
    "prompt": "Which emphysema subtype is characterized by the centrilobular lucencies in this CT?",
    "options": [
      "Panlobular emphysema",
      "Paraseptal emphysema",
      "Centrilobular emphysema",
      "UIP fibrosis"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Zentrilobulaeres_Lungenemphysem_65M_-_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zentrilobulaeres_Lungenemphysem_65M_-_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Zentrilobulaeres Lungenemphysem 65M - CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/21/Zentrilobulaeres_Lungenemphysem_65M_-_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Centrilobular emphysema begins near respiratory bronchioles and produces focal low-attenuation areas.",
      "details": [
        "It is strongly associated with smoking and often upper-lobe predominant.",
        "Unlike true cysts, these lucencies may lack a definable wall."
      ],
      "whyOthers": [
        {
          "option": "Panlobular emphysema",
          "reason": "Affects the entire secondary lobule more uniformly."
        },
        {
          "option": "Paraseptal emphysema",
          "reason": "Predominates adjacent to pleura and septa."
        },
        {
          "option": "UIP fibrosis",
          "reason": "Produces reticulation and honeycombing."
        }
      ],
      "ruleOut": [
        "Panlobular emphysema: Affects the entire secondary lobule more uniformly.",
        "Paraseptal emphysema: Predominates adjacent to pleura and septa.",
        "UIP fibrosis: Produces reticulation and honeycombing."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0140",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900135",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Obstructive disease",
    "chapter": "Obstructive disease",
    "level": "Moderate",
    "prompt": "Which subtype of emphysema best matches the relatively uniform destruction of secondary pulmonary lobules shown?",
    "options": [
      "Centrilobular emphysema",
      "Panlobular emphysema",
      "Bronchiectasis",
      "Paraseptal emphysema"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Panlobulaeres_Lungenemphysem_53M_-_CT_axial_und_koronar_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Panlobulaeres_Lungenemphysem_53M_-_CT_axial_und_koronar_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Panlobulaeres Lungenemphysem 53M - CT axial und koronar - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a9/Panlobulaeres_Lungenemphysem_53M_-_CT_axial_und_koronar_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Panlobular emphysema affects the entire acinus relatively uniformly.",
      "details": [
        "Lower-lobe predominance can occur in alpha-1 antitrypsin deficiency.",
        "Clinical testing may be indicated in early or atypical emphysema."
      ],
      "whyOthers": [
        {
          "option": "Centrilobular emphysema",
          "reason": "Initially affects the center of the lobule."
        },
        {
          "option": "Bronchiectasis",
          "reason": "Is abnormal airway dilatation."
        },
        {
          "option": "Paraseptal emphysema",
          "reason": "Affects distal acini near pleural surfaces."
        }
      ],
      "ruleOut": [
        "Centrilobular emphysema: Initially affects the center of the lobule.",
        "Bronchiectasis: Is abnormal airway dilatation.",
        "Paraseptal emphysema: Affects distal acini near pleural surfaces."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0141",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900136",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Benign liver tumors",
    "chapter": "Benign liver tumors",
    "level": "Moderate",
    "prompt": "Which benign hepatic lesion classically demonstrates peripheral nodular enhancement with progressive inward fill-in?",
    "options": [
      "Hepatocellular carcinoma",
      "Liver abscess",
      "Hepatic cyst",
      "Hepatic hemangioma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Leberhaemangiom_in_der_Computertomografie_81W_-_CT_axial_KM_arteriell_und_portalvenoes_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Leberhaemangiom_in_der_Computertomografie_81W_-_CT_axial_KM_arteriell_und_portalvenoes_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Leberhaemangiom in der Computertomografie 81W - CT axial KM arteriell und portalvenoes - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Leberhaemangiom_in_der_Computertomografie_81W_-_CT_axial_KM_arteriell_und_portalvenoes_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Peripheral discontinuous nodular enhancement with centripetal progression is typical of hemangioma.",
      "details": [
        "Enhancing portions generally follow blood-pool attenuation across phases.",
        "Atypical lesions may require further MRI characterization."
      ],
      "whyOthers": [
        {
          "option": "Hepatocellular carcinoma",
          "reason": "Often shows arterial hyperenhancement and washout in an at-risk liver."
        },
        {
          "option": "Liver abscess",
          "reason": "May show a rim with inflammatory change."
        },
        {
          "option": "Hepatic cyst",
          "reason": "Does not enhance."
        }
      ],
      "ruleOut": [
        "Hepatocellular carcinoma: Often shows arterial hyperenhancement and washout in an at-risk liver.",
        "Liver abscess: May show a rim with inflammatory change.",
        "Hepatic cyst: Does not enhance."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0142",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900137",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Craniocervical junction",
    "chapter": "Craniocervical junction",
    "level": "Moderate",
    "prompt": "Which malformation is shown by descent of the cerebellar tonsils below the foramen magnum?",
    "options": [
      "Agenesis of corpus callosum",
      "Chiari I malformation",
      "Holoprosencephaly",
      "Dandy-Walker malformation"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Chiari-1-Malformation_13W_-_MR_T2_sagittal_-_001.jpg/500px-Chiari-1-Malformation_13W_-_MR_T2_sagittal_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chiari-1-Malformation_13W_-_MR_T2_sagittal_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Chiari-1-Malformation 13W - MR T2 sagittal - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/7d/Chiari-1-Malformation_13W_-_MR_T2_sagittal_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Inferior cerebellar tonsillar displacement is the characteristic imaging feature of Chiari I.",
      "details": [
        "Degree of descent alone does not determine symptoms.",
        "Associated syringomyelia should be assessed on spinal imaging when indicated."
      ],
      "whyOthers": [
        {
          "option": "Agenesis of corpus callosum",
          "reason": "Affects the cerebral commissure."
        },
        {
          "option": "Holoprosencephaly",
          "reason": "Involves abnormal forebrain division."
        },
        {
          "option": "Dandy-Walker malformation",
          "reason": "Involves vermian development and posterior fossa cystic enlargement."
        }
      ],
      "ruleOut": [
        "Agenesis of corpus callosum: Affects the cerebral commissure.",
        "Holoprosencephaly: Involves abnormal forebrain division.",
        "Dandy-Walker malformation: Involves vermian development and posterior fossa cystic enlargement."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0143",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900138",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Cisternal lesions",
    "chapter": "Cisternal lesions",
    "level": "Moderate",
    "prompt": "Which extra-axial lesion characteristically shows high signal on diffusion-weighted imaging compared with CSF?",
    "options": [
      "Epidermoid cyst",
      "Simple enlarged cistern",
      "Arachnoid cyst",
      "Lipoma"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Epidermoidzyste_MRT_DWI_ax.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Epidermoidzyste_MRT_DWI_ax.jpg",
      "alt": "Medical reference image",
      "filename": "Epidermoidzyste MRT DWI ax.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Epidermoidzyste_MRT_DWI_ax.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An epidermoid lesion often demonstrates restricted diffusion relative to CSF.",
      "details": [
        "The lesion may insinuate around cisternal neurovascular structures.",
        "FLAIR may show incomplete suppression compared with an arachnoid cyst."
      ],
      "whyOthers": [
        {
          "option": "Simple enlarged cistern",
          "reason": "Should follow CSF signal on all sequences."
        },
        {
          "option": "Arachnoid cyst",
          "reason": "Usually follows CSF diffusion characteristics."
        },
        {
          "option": "Lipoma",
          "reason": "Has characteristic fat signal."
        }
      ],
      "ruleOut": [
        "Simple enlarged cistern: Should follow CSF signal on all sequences.",
        "Arachnoid cyst: Usually follows CSF diffusion characteristics.",
        "Lipoma: Has characteristic fat signal."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0144",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900139",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Thyroid Doppler",
    "chapter": "Thyroid Doppler",
    "level": "Moderate",
    "prompt": "Which disorder is suggested by the marked diffuse thyroid hypervascularity in a thyrotoxic patient?",
    "options": [
      "Simple thyroid cyst",
      "Destructive painless thyroiditis",
      "Ectopic parathyroid adenoma",
      "Graves disease"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Morbus_Basedow_mit_erheblicher_Hyperperfusion_76W_-_US_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morbus_Basedow_mit_erheblicher_Hyperperfusion_76W_-_US_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Morbus Basedow mit erheblicher Hyperperfusion 76W - US - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/db/Morbus_Basedow_mit_erheblicher_Hyperperfusion_76W_-_US_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Diffuse intense Doppler flow is characteristic of the thyroid inferno pattern in Graves disease.",
      "details": [
        "TSH receptor antibodies support the diagnosis.",
        "Doppler findings must be interpreted alongside thyroid function tests."
      ],
      "whyOthers": [
        {
          "option": "Simple thyroid cyst",
          "reason": "Has no diffuse parenchymal hypervascularity."
        },
        {
          "option": "Destructive painless thyroiditis",
          "reason": "Usually has less increased flow in the thyrotoxic phase."
        },
        {
          "option": "Ectopic parathyroid adenoma",
          "reason": "Is a focal extrathyroid lesion."
        }
      ],
      "ruleOut": [
        "Simple thyroid cyst: Has no diffuse parenchymal hypervascularity.",
        "Destructive painless thyroiditis: Usually has less increased flow in the thyrotoxic phase.",
        "Ectopic parathyroid adenoma: Is a focal extrathyroid lesion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0145",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900140",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Spine",
    "chapter": "Spine",
    "level": "Moderate",
    "prompt": "Which intervertebral disc level is involved in this lumbar MRI example?",
    "options": [
      "T4-T5",
      "L4-L5",
      "C5-C6",
      "T12-L1"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Diskusprolaps_L45_31W_-_MR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Diskusprolaps_L45_31W_-_MR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Diskusprolaps L45 31W - MR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Diskusprolaps_L45_31W_-_MR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The disc abnormality is at the L4-L5 interspace.",
      "details": [
        "A posterolateral L4-L5 herniation often affects the traversing L5 root.",
        "Clinical symptoms and the site of neural compression guide management."
      ],
      "whyOthers": [
        {
          "option": "T4-T5",
          "reason": "Is in the thoracic spine."
        },
        {
          "option": "C5-C6",
          "reason": "Is in the cervical spine."
        },
        {
          "option": "T12-L1",
          "reason": "Is at the thoracolumbar junction."
        }
      ],
      "ruleOut": [
        "T4-T5: Is in the thoracic spine.",
        "C5-C6: Is in the cervical spine.",
        "T12-L1: Is at the thoracolumbar junction."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0146",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900141",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Shoulder disorders",
    "chapter": "Shoulder disorders",
    "level": "Moderate",
    "prompt": "Which condition explains the calcific deposit adjacent to the greater tuberosity?",
    "options": [
      "Osteoid osteoma",
      "Septic arthritis",
      "Calcific rotator cuff tendinopathy",
      "Acute shoulder dislocation"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Tendinosis_calcarea_der_Supraspinatussehne_56M_-_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tendinosis_calcarea_der_Supraspinatussehne_56M_-_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Tendinosis calcarea der Supraspinatussehne 56M - CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Tendinosis_calcarea_der_Supraspinatussehne_56M_-_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Calcification in the supraspinatus region supports calcific tendinopathy.",
      "details": [
        "Hydroxyapatite deposition is the usual substrate.",
        "Ultrasound can localize the deposit and assess tendon or bursal inflammation."
      ],
      "whyOthers": [
        {
          "option": "Osteoid osteoma",
          "reason": "Is a focal osseous nidus."
        },
        {
          "option": "Septic arthritis",
          "reason": "Does not usually produce an isolated tendon deposit."
        },
        {
          "option": "Acute shoulder dislocation",
          "reason": "Produces loss of joint congruity."
        }
      ],
      "ruleOut": [
        "Osteoid osteoma: Is a focal osseous nidus.",
        "Septic arthritis: Does not usually produce an isolated tendon deposit.",
        "Acute shoulder dislocation: Produces loss of joint congruity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0147",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900142",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Crystal arthropathy",
    "chapter": "Crystal arthropathy",
    "level": "Moderate",
    "prompt": "Which crystal deposition disorder is classically associated with this meniscal and cartilage calcification?",
    "options": [
      "Calcium pyrophosphate deposition disease",
      "Osteomalacia",
      "Rheumatoid arthritis",
      "Gout"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Chondrokalzinose_Kniegelenk_95W_-_CR_2_Ebenen_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chondrokalzinose_Kniegelenk_95W_-_CR_2_Ebenen_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Chondrokalzinose Kniegelenk 95W - CR 2 Ebenen - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/ed/Chondrokalzinose_Kniegelenk_95W_-_CR_2_Ebenen_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Chondrocalcinosis is a characteristic imaging finding of CPP deposition.",
      "details": [
        "The knee and wrist are common sites.",
        "Synovial fluid may show weakly positively birefringent rhomboid crystals."
      ],
      "whyOthers": [
        {
          "option": "Osteomalacia",
          "reason": "Causes impaired bone mineralization."
        },
        {
          "option": "Rheumatoid arthritis",
          "reason": "Usually causes erosive synovitis and osteopenia."
        },
        {
          "option": "Gout",
          "reason": "More characteristically causes tophi and juxta-articular erosions."
        }
      ],
      "ruleOut": [
        "Osteomalacia: Causes impaired bone mineralization.",
        "Rheumatoid arthritis: Usually causes erosive synovitis and osteopenia.",
        "Gout: More characteristically causes tophi and juxta-articular erosions."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0148",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900143",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Pediatric tumors",
    "chapter": "Pediatric tumors",
    "level": "Moderate",
    "prompt": "Which embryonal tumor is an important diagnosis for a midline posterior fossa mass in a child?",
    "options": [
      "Pituitary adenoma",
      "Medulloblastoma",
      "Colloid cyst",
      "Vestibular schwannoma"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Medulloblastom_-_MRT_-_T2_sagittal_-_015.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Medulloblastom_-_MRT_-_T2_sagittal_-_015.jpg",
      "alt": "Medical reference image",
      "filename": "Medulloblastom - MRT - T2 sagittal - 015.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e5/Medulloblastom_-_MRT_-_T2_sagittal_-_015.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A pediatric midline cerebellar mass may represent medulloblastoma.",
      "details": [
        "Restricted diffusion is common because of high cellularity.",
        "Craniospinal staging assesses dissemination through CSF pathways."
      ],
      "whyOthers": [
        {
          "option": "Pituitary adenoma",
          "reason": "Is a sellar tumor."
        },
        {
          "option": "Colloid cyst",
          "reason": "Typically occurs at the foramen of Monro."
        },
        {
          "option": "Vestibular schwannoma",
          "reason": "Usually centers at the internal auditory canal."
        }
      ],
      "ruleOut": [
        "Pituitary adenoma: Is a sellar tumor.",
        "Colloid cyst: Typically occurs at the foramen of Monro.",
        "Vestibular schwannoma: Usually centers at the internal auditory canal."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0149",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900144",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Metabolic bone disease",
    "chapter": "Metabolic bone disease",
    "level": "Moderate",
    "prompt": "Which disorder produces the metaphyseal cupping and fraying in these pediatric radiographs?",
    "options": [
      "Osteopetrosis",
      "SCFE",
      "Achondroplasia",
      "Rickets"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/68/FlorideRachitis-kl.jpeg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:FlorideRachitis-kl.jpeg",
      "alt": "Medical reference image",
      "filename": "FlorideRachitis-kl.jpeg",
      "author": "Kinderradiologie Olgahospital Klinikum Stuttgart (Zieger M)",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/68/FlorideRachitis-kl.jpeg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Defective mineralization at growing physes causes the metaphyseal changes of rickets.",
      "details": [
        "Vitamin D deficiency is one of several causes.",
        "Biochemical evaluation helps distinguish nutritional from renal and hereditary causes."
      ],
      "whyOthers": [
        {
          "option": "Osteopetrosis",
          "reason": "Produces increased bone density."
        },
        {
          "option": "SCFE",
          "reason": "Involves the proximal femoral physis specifically."
        },
        {
          "option": "Achondroplasia",
          "reason": "Produces disproportionate skeletal growth rather than typical mineralization failure."
        }
      ],
      "ruleOut": [
        "Osteopetrosis: Produces increased bone density.",
        "SCFE: Involves the proximal femoral physis specifically.",
        "Achondroplasia: Produces disproportionate skeletal growth rather than typical mineralization failure."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0150",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900145",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric imaging",
    "subtopic": "Bone fragility",
    "chapter": "Bone fragility",
    "level": "Moderate",
    "prompt": "Which heritable disorder best explains the neonatal skeletal fragility shown?",
    "options": [
      "Osteogenesis imperfecta",
      "Osteopetrosis",
      "Blount disease",
      "Marfan syndrome"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/60/Osteogenesis_imperfecta_Roentgenaufnahmen_bei_einem_Neugeborenen_0W_-_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteogenesis_imperfecta_Roentgenaufnahmen_bei_einem_Neugeborenen_0W_-_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Osteogenesis imperfecta Roentgenaufnahmen bei einem Neugeborenen 0W - CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/60/Osteogenesis_imperfecta_Roentgenaufnahmen_bei_einem_Neugeborenen_0W_-_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Multiple fractures and abnormal bone mineralization can indicate osteogenesis imperfecta.",
      "details": [
        "Many forms involve pathogenic variants affecting type I collagen.",
        "Severity ranges widely; some perinatal forms cause profound respiratory compromise."
      ],
      "whyOthers": [
        {
          "option": "Osteopetrosis",
          "reason": "Causes abnormally dense bones rather than typical diffuse osteopenia."
        },
        {
          "option": "Blount disease",
          "reason": "Is a localized proximal tibial growth disorder."
        },
        {
          "option": "Marfan syndrome",
          "reason": "Does not typically cause multiple congenital fractures."
        }
      ],
      "ruleOut": [
        "Osteopetrosis: Causes abnormally dense bones rather than typical diffuse osteopenia.",
        "Blount disease: Is a localized proximal tibial growth disorder.",
        "Marfan syndrome: Does not typically cause multiple congenital fractures."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0151",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900146",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Diaphragmatic disorders",
    "chapter": "Diaphragmatic disorders",
    "level": "Moderate",
    "prompt": "Which diagnosis best explains the retrocardiac gas-containing structure in this chest radiograph?",
    "options": [
      "Pericardial effusion",
      "Pneumothorax",
      "Pleural effusion",
      "Hiatal hernia"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/07-01-Hiatushernie_pa.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:07-01-Hiatushernie_pa.png",
      "alt": "Medical reference image",
      "filename": "07-01-Hiatushernie pa.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/26/07-01-Hiatushernie_pa.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A gas-containing retrocardiac structure can represent stomach herniated through the esophageal hiatus.",
      "details": [
        "A lateral projection can establish posterior mediastinal location.",
        "CT or contrast swallow may clarify anatomy when necessary."
      ],
      "whyOthers": [
        {
          "option": "Pericardial effusion",
          "reason": "Can enlarge the cardiac silhouette."
        },
        {
          "option": "Pneumothorax",
          "reason": "Produces pleural air beyond the lung edge."
        },
        {
          "option": "Pleural effusion",
          "reason": "Produces fluid opacity without intragastric gas."
        }
      ],
      "ruleOut": [
        "Pericardial effusion: Can enlarge the cardiac silhouette.",
        "Pneumothorax: Produces pleural air beyond the lung edge.",
        "Pleural effusion: Produces fluid opacity without intragastric gas."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0152",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900147",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Trauma",
    "chapter": "Trauma",
    "level": "Moderate",
    "prompt": "Which gas-related complication is demonstrated in the mediastinum and chest wall after rib fractures?",
    "options": [
      "Pulmonary fibrosis",
      "Pneumomediastinum with subcutaneous emphysema",
      "Simple pleural effusion",
      "Pericardial effusion"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/Weichteil-_und_Mediastinalemphysem_nach_Rippenserienfraktur_88M_-_CR_ap_und_CT_coronar_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Weichteil-_und_Mediastinalemphysem_nach_Rippenserienfraktur_88M_-_CR_ap_und_CT_coronar_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Weichteil- und Mediastinalemphysem nach Rippenserienfraktur 88M - CR ap und CT coronar - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/11/Weichteil-_und_Mediastinalemphysem_nach_Rippenserienfraktur_88M_-_CR_ap_und_CT_coronar_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Air tracking along mediastinal and subcutaneous tissue planes accounts for this appearance.",
      "details": [
        "Trauma can cause air leakage from injured lung or airway structures.",
        "Associated pneumothorax and other injuries must be sought."
      ],
      "whyOthers": [
        {
          "option": "Pulmonary fibrosis",
          "reason": "Is chronic parenchymal scarring."
        },
        {
          "option": "Simple pleural effusion",
          "reason": "Is fluid, not soft-tissue gas."
        },
        {
          "option": "Pericardial effusion",
          "reason": "Is fluid surrounding the heart."
        }
      ],
      "ruleOut": [
        "Pulmonary fibrosis: Is chronic parenchymal scarring.",
        "Simple pleural effusion: Is fluid, not soft-tissue gas.",
        "Pericardial effusion: Is fluid surrounding the heart."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0153",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900148",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Mediastinal masses",
    "chapter": "Mediastinal masses",
    "level": "Moderate",
    "prompt": "Which mediastinal compartment contains the primary mass in this example of a thymic epithelial malignancy?",
    "options": [
      "Prevascular (anterior) mediastinum",
      "Visceral (middle) mediastinum",
      "Paravertebral (posterior) mediastinum",
      "Pleural space"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Thymuskarzinom_Plattenepithel_-_CT_axial_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Thymuskarzinom_Plattenepithel_-_CT_axial_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Thymuskarzinom Plattenepithel - CT axial - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f9/Thymuskarzinom_Plattenepithel_-_CT_axial_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Thymic epithelial tumors arise in the prevascular mediastinum.",
      "details": [
        "Lymphoma, germ-cell tumor and thyroid lesions are important alternatives in this compartment.",
        "Invasion and metastatic disease help stage thymic malignancies."
      ],
      "whyOthers": [
        {
          "option": "Visceral (middle) mediastinum",
          "reason": "Contains the trachea, esophagus and central vessels."
        },
        {
          "option": "Paravertebral (posterior) mediastinum",
          "reason": "Contains paraspinal tissues."
        },
        {
          "option": "Pleural space",
          "reason": "Lies outside the mediastinum."
        }
      ],
      "ruleOut": [
        "Visceral (middle) mediastinum: Contains the trachea, esophagus and central vessels.",
        "Paravertebral (posterior) mediastinum: Contains paraspinal tissues.",
        "Pleural space: Lies outside the mediastinum."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0154",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900149",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Chest imaging",
    "subtopic": "Pulmonary nodules",
    "chapter": "Pulmonary nodules",
    "level": "Moderate",
    "prompt": "What benign pulmonary lesion is a classic cause of a nodule containing fat or popcorn-type calcification?",
    "options": [
      "Pulmonary hamartoma",
      "Pleural plaque",
      "Lobar atelectasis",
      "Pulmonary embolism"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/db/Hamartom_der_Lunge_78M_-_CT_axial_und_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hamartom_der_Lunge_78M_-_CT_axial_und_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Hamartom der Lunge 78M - CT axial und CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/db/Hamartom_der_Lunge_78M_-_CT_axial_und_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A well-defined nodule with characteristic fat or coarse popcorn calcification favors hamartoma.",
      "details": [
        "Hamartomas often contain cartilage and other mature mesenchymal elements.",
        "Indeterminate nodules require risk-based assessment rather than assumption of benignity."
      ],
      "whyOthers": [
        {
          "option": "Pleural plaque",
          "reason": "Is based on the pleura."
        },
        {
          "option": "Lobar atelectasis",
          "reason": "Is a volume-loss process."
        },
        {
          "option": "Pulmonary embolism",
          "reason": "Is intravascular."
        }
      ],
      "ruleOut": [
        "Pleural plaque: Is based on the pleura.",
        "Lobar atelectasis: Is a volume-loss process.",
        "Pulmonary embolism: Is intravascular."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0155",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900150",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Renal tumors",
    "chapter": "Renal tumors",
    "level": "Moderate",
    "prompt": "Which renal tumor is classically identified by macroscopic fat within the renal mass?",
    "options": [
      "Urothelial carcinoma",
      "Renal abscess",
      "Simple cyst",
      "Angiomyolipoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Angiomyolipom_Niere_rechts_CT_axial.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angiomyolipom_Niere_rechts_CT_axial.png",
      "alt": "Medical reference image",
      "filename": "Angiomyolipom Niere rechts CT axial.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Angiomyolipom_Niere_rechts_CT_axial.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Macroscopic fat strongly favors a classic renal angiomyolipoma.",
      "details": [
        "It consists of variable proportions of vessels, smooth muscle and adipose tissue.",
        "Hemorrhage risk depends on lesion and vascular characteristics, not size alone."
      ],
      "whyOthers": [
        {
          "option": "Urothelial carcinoma",
          "reason": "Usually originates in the collecting system."
        },
        {
          "option": "Renal abscess",
          "reason": "Is an inflammatory collection."
        },
        {
          "option": "Simple cyst",
          "reason": "Contains fluid, not macroscopic fat."
        }
      ],
      "ruleOut": [
        "Urothelial carcinoma: Usually originates in the collecting system.",
        "Renal abscess: Is an inflammatory collection.",
        "Simple cyst: Contains fluid, not macroscopic fat."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0156",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900151",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Pancreas",
    "chapter": "Pancreas",
    "level": "Moderate",
    "prompt": "Which diagnosis best explains the pancreatic calcifications on these studies?",
    "options": [
      "Chronic calcific pancreatitis",
      "Acute uncomplicated pancreatitis",
      "Cholecystitis",
      "Splenic infarction"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Multiple_Pankreasverkalkungen_bei_chronischer_Pankreatitis_79W_-_CT_und_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Multiple_Pankreasverkalkungen_bei_chronischer_Pankreatitis_79W_-_CT_und_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Multiple Pankreasverkalkungen bei chronischer Pankreatitis 79W - CT und CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4a/Multiple_Pankreasverkalkungen_bei_chronischer_Pankreatitis_79W_-_CT_und_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Pancreatic ductal and parenchymal calcification is characteristic of chronic pancreatitis.",
      "details": [
        "Ductal dilatation and glandular atrophy may accompany advanced disease.",
        "Exocrine insufficiency and pancreatogenic diabetes may develop."
      ],
      "whyOthers": [
        {
          "option": "Acute uncomplicated pancreatitis",
          "reason": "Usually does not cause established intraductal calcifications."
        },
        {
          "option": "Cholecystitis",
          "reason": "Centers on the gallbladder."
        },
        {
          "option": "Splenic infarction",
          "reason": "Produces splenic perfusion defects."
        }
      ],
      "ruleOut": [
        "Acute uncomplicated pancreatitis: Usually does not cause established intraductal calcifications.",
        "Cholecystitis: Centers on the gallbladder.",
        "Splenic infarction: Produces splenic perfusion defects."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0157",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900152",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Abdominal wall",
    "chapter": "Abdominal wall",
    "level": "Moderate",
    "prompt": "Which diagnosis is demonstrated by protrusion of abdominal contents through the inguinal region on ultrasound?",
    "options": [
      "Hydrocele",
      "Inguinal hernia",
      "Lymphadenopathy",
      "Spermatocele"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/46/Ultrasonography_of_inguinal_hernia.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ultrasonography_of_inguinal_hernia.jpg",
      "alt": "Medical reference image",
      "filename": "Ultrasonography of inguinal hernia.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/46/Ultrasonography_of_inguinal_hernia.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A protrusion through the inguinal canal represents an inguinal hernia.",
      "details": [
        "Dynamic scanning with Valsalva or standing may demonstrate intermittent herniation.",
        "Reducibility, bowel perfusion and symptoms help assess complications."
      ],
      "whyOthers": [
        {
          "option": "Hydrocele",
          "reason": "Is a fluid collection around the testis or cord."
        },
        {
          "option": "Lymphadenopathy",
          "reason": "Appears as nodal tissue rather than dynamic protrusion."
        },
        {
          "option": "Spermatocele",
          "reason": "Is an epididymal cyst."
        }
      ],
      "ruleOut": [
        "Hydrocele: Is a fluid collection around the testis or cord.",
        "Lymphadenopathy: Appears as nodal tissue rather than dynamic protrusion.",
        "Spermatocele: Is an epididymal cyst."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0158",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900153",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Abdominal imaging",
    "subtopic": "Esophagus",
    "chapter": "Esophagus",
    "level": "Moderate",
    "prompt": "Which motility disorder is associated with the distal esophageal tapering on this contrast study?",
    "options": [
      "Zenker diverticulum",
      "Esophageal varices",
      "Hiatal hernia",
      "Achalasia"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Achalasie_im_Breischluck_002.png/500px-Achalasie_im_Breischluck_002.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Achalasie_im_Breischluck_002.png",
      "alt": "Medical reference image",
      "filename": "Achalasie im Breischluck 002.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "Wikimedia resized preview; no edits by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b1/Achalasie_im_Breischluck_002.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Smooth distal tapering with proximal dilatation is typical of achalasia.",
      "details": [
        "Impaired relaxation of the esophagogastric junction and aperistalsis underlie the disorder.",
        "High-resolution manometry is the reference physiologic test."
      ],
      "whyOthers": [
        {
          "option": "Zenker diverticulum",
          "reason": "Is a pharyngoesophageal outpouching."
        },
        {
          "option": "Esophageal varices",
          "reason": "Produce serpiginous luminal impressions."
        },
        {
          "option": "Hiatal hernia",
          "reason": "Shows stomach extending through the hiatus."
        }
      ],
      "ruleOut": [
        "Zenker diverticulum: Is a pharyngoesophageal outpouching.",
        "Esophageal varices: Produce serpiginous luminal impressions.",
        "Hiatal hernia: Shows stomach extending through the hiatus."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0159",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900154",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Renal calcification",
    "chapter": "Renal calcification",
    "level": "Moderate",
    "prompt": "Which term describes diffuse calcium deposition within renal parenchyma rather than an isolated collecting-system calculus?",
    "options": [
      "Renal infarction",
      "Nephrocalcinosis",
      "Hydronephrosis",
      "Pyonephrosis"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Nephrocalcinosis.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Nephrocalcinosis.jpg",
      "alt": "Medical reference image",
      "filename": "Nephrocalcinosis.jpg",
      "author": "Felix-felix (English Wikipedia)",
      "license": "Public domain (author release)",
      "licenseUrl": "https://commons.wikimedia.org/wiki/File:Nephrocalcinosis.jpg",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/9b/Nephrocalcinosis.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image visually opened via web during preparation; license and author recorded from source registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Parenchymal calcification is nephrocalcinosis.",
      "details": [
        "Medullary nephrocalcinosis may occur in distal renal tubular acidosis or hyperparathyroidism.",
        "Metabolic evaluation helps identify the cause."
      ],
      "whyOthers": [
        {
          "option": "Renal infarction",
          "reason": "Is loss of regional perfusion."
        },
        {
          "option": "Hydronephrosis",
          "reason": "Is collecting-system dilatation."
        },
        {
          "option": "Pyonephrosis",
          "reason": "Is infected obstructed collecting-system fluid."
        }
      ],
      "ruleOut": [
        "Renal infarction: Is loss of regional perfusion.",
        "Hydronephrosis: Is collecting-system dilatation.",
        "Pyonephrosis: Is infected obstructed collecting-system fluid."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B2-0160",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900155",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Obstetric imaging",
    "subtopic": "Obstetric ultrasound and maternal imaging",
    "chapter": "Early pregnancy",
    "level": "Moderate",
    "prompt": "On this early pregnancy ultrasound, the sac is visible but an embryo is not. If the mean sac diameter is at least 25 mm on transvaginal imaging, what diagnosis is supported?",
    "options": [
      "Molar pregnancy",
      "Anembryonic pregnancy",
      "Complete miscarriage",
      "Normal viable pregnancy"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Anembryonic_gestation.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anembryonic_gestation.jpg",
      "alt": "Medical reference image",
      "filename": "Anembryonic gestation.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Anembryonic_gestation.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An empty gestational sac at the stated threshold meets criteria for pregnancy failure.",
      "details": [
        "Below the threshold, repeat scanning rather than immediate diagnosis is appropriate.",
        "Dating by the last menstrual period alone is not reliable for declaring nonviability."
      ],
      "whyOthers": [
        {
          "option": "Normal viable pregnancy",
          "reason": "An embryo should be visible at this diagnostic threshold."
        },
        {
          "option": "Complete miscarriage",
          "reason": "A gestational sac remains visible."
        },
        {
          "option": "Molar pregnancy",
          "reason": "Typically abnormal trophoblastic tissue rather than an empty sac."
        }
      ],
      "ruleOut": [
        "Normal viable pregnancy: An embryo should be visible at this diagnostic threshold.",
        "Complete miscarriage: A gestational sac remains visible.",
        "Molar pregnancy: Typically abnormal trophoblastic tissue rather than an empty sac."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0161",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900156",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Hip osteonecrosis",
    "level": "Moderate",
    "prompt": "The hip radiograph shows femoral head deformity in a patient with prolonged corticosteroid exposure. Which process accounts for the subchondral collapse?",
    "options": [
      "Transient osteoporosis",
      "Slipped capital femoral epiphysis",
      "Septic arthritis",
      "Osteonecrosis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Hueftkopfnekrose_nach_Kortison_28jm_-_Roe_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hueftkopfnekrose_nach_Kortison_28jm_-_Roe_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Hueftkopfnekrose nach Kortison 28jm - Roe ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Hueftkopfnekrose_nach_Kortison_28jm_-_Roe_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Ischemic death of subchondral bone allows the femoral head to collapse.",
      "details": [
        "MRI is more sensitive in early disease before radiographic changes develop.",
        "Steroid exposure and alcohol use are recognized nontraumatic risk factors."
      ],
      "whyOthers": [
        {
          "option": "Transient osteoporosis",
          "reason": "Usually lacks focal subchondral collapse initially."
        },
        {
          "option": "Septic arthritis",
          "reason": "Joint space destruction and clinical infection dominate."
        },
        {
          "option": "Slipped capital femoral epiphysis",
          "reason": "Involves a developing physis."
        }
      ],
      "ruleOut": [
        "Transient osteoporosis: Usually lacks focal subchondral collapse initially.",
        "Septic arthritis: Joint space destruction and clinical infection dominate.",
        "Slipped capital femoral epiphysis: Involves a developing physis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0162",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900157",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Hand arthritis",
    "level": "Moderate",
    "prompt": "Which joint distribution in this hand film most supports degenerative rather than rheumatoid arthritis?",
    "options": [
      "Metacarpophalangeal joints alone",
      "Distal interphalangeal and thumb base joints",
      "Radioulnar joint alone",
      "Proximal radioulnar joint"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/af/Klassische_Heberden-Arthrose_und_deformierende_Rhizarthrose_77W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Klassische_Heberden-Arthrose_und_deformierende_Rhizarthrose_77W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Klassische Heberden-Arthrose und deformierende Rhizarthrose 77W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/af/Klassische_Heberden-Arthrose_und_deformierende_Rhizarthrose_77W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The DIP joints and first carpometacarpal articulation are typical sites of hand osteoarthritis.",
      "details": [
        "Marginal osteophytes and subchondral sclerosis support degeneration.",
        "Rheumatoid arthritis generally spares the DIP joints."
      ],
      "whyOthers": [
        {
          "option": "Metacarpophalangeal joints alone",
          "reason": "This distribution is more characteristic of inflammatory arthritis."
        },
        {
          "option": "Radioulnar joint alone",
          "reason": "Does not explain the digital osteophytes."
        },
        {
          "option": "Proximal radioulnar joint",
          "reason": "Not part of this hand film."
        }
      ],
      "ruleOut": [
        "Metacarpophalangeal joints alone: This distribution is more characteristic of inflammatory arthritis.",
        "Radioulnar joint alone: Does not explain the digital osteophytes.",
        "Proximal radioulnar joint: Not part of this hand film."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0163",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900158",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Hirschsprung disease",
    "level": "Moderate",
    "prompt": "On this contrast enema, which bowel segment corresponds to the aganglionic portion?",
    "options": [
      "Cecum",
      "Dilated proximal colon",
      "Terminal ileum",
      "Narrow distal rectosigmoid segment"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/45/Short_segment_Hirschsprung_disease.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Short_segment_Hirschsprung_disease.jpg",
      "alt": "Medical reference image",
      "filename": "Short segment Hirschsprung disease.jpg",
      "author": "Cerevisae",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/45/Short_segment_Hirschsprung_disease.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The aganglionic distal bowel fails to relax and remains relatively narrow.",
      "details": [
        "The rectosigmoid ratio may be reversed in short-segment disease.",
        "Rectal suction biopsy establishes the diagnosis."
      ],
      "whyOthers": [
        {
          "option": "Dilated proximal colon",
          "reason": "This is usually ganglionated bowel proximal to the obstruction."
        },
        {
          "option": "Terminal ileum",
          "reason": "Not the distal transition zone in this image."
        },
        {
          "option": "Cecum",
          "reason": "Does not correspond to the narrowed distal segment."
        }
      ],
      "ruleOut": [
        "Dilated proximal colon: This is usually ganglionated bowel proximal to the obstruction.",
        "Terminal ileum: Not the distal transition zone in this image.",
        "Cecum: Does not correspond to the narrowed distal segment."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0164",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900159",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Pathological fracture",
    "level": "Moderate",
    "prompt": "A child has a fracture through a central lucency in the proximal humerus. Which underlying lesion is most likely?",
    "options": [
      "Osteoid osteoma",
      "Osteochondroma",
      "Enostosis",
      "Unicameral bone cyst"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Juvenile_Knochenzyste_Humerus_mit_pathologischer_Fraktur_9W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Juvenile_Knochenzyste_Humerus_mit_pathologischer_Fraktur_9W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Juvenile Knochenzyste Humerus mit pathologischer Fraktur 9W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Juvenile_Knochenzyste_Humerus_mit_pathologischer_Fraktur_9W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A central, well-defined proximal humeral lucency with fracture is typical of a simple bone cyst.",
      "details": [
        "A fallen fragment within the cyst can support the diagnosis.",
        "Many cysts are discovered following a low-energy pathological fracture."
      ],
      "whyOthers": [
        {
          "option": "Osteochondroma",
          "reason": "An external bony projection is expected."
        },
        {
          "option": "Osteoid osteoma",
          "reason": "Typically has a small nidus with surrounding sclerosis."
        },
        {
          "option": "Enostosis",
          "reason": "A dense bone island rather than a lucency."
        }
      ],
      "ruleOut": [
        "Osteochondroma: An external bony projection is expected.",
        "Osteoid osteoma: Typically has a small nidus with surrounding sclerosis.",
        "Enostosis: A dense bone island rather than a lucency."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0165",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900160",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Reconstruction devices",
    "level": "Moderate",
    "prompt": "Which implanted device is visible over the chest wall following mastectomy?",
    "options": [
      "Breast tissue expander",
      "Aortic stent graft",
      "Pleural drainage catheter",
      "Pacemaker generator"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Mamma-Expander_nach_Ablatio_mammae_61W_-_CR_pa_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mamma-Expander_nach_Ablatio_mammae_61W_-_CR_pa_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Mamma-Expander nach Ablatio mammae 61W - CR pa - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Mamma-Expander_nach_Ablatio_mammae_61W_-_CR_pa_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The broad prosthetic contour and filling port are consistent with a tissue expander.",
      "details": [
        "Expanders prepare the soft tissues for definitive reconstruction.",
        "MRI safety depends on the exact device and magnetic port design."
      ],
      "whyOthers": [
        {
          "option": "Pacemaker generator",
          "reason": "Would be connected to transvenous leads."
        },
        {
          "option": "Pleural drainage catheter",
          "reason": "A tubular device rather than a broad implant."
        },
        {
          "option": "Aortic stent graft",
          "reason": "Would project along the aorta."
        }
      ],
      "ruleOut": [
        "Pacemaker generator: Would be connected to transvenous leads.",
        "Pleural drainage catheter: A tubular device rather than a broad implant.",
        "Aortic stent graft: Would project along the aorta."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0166",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900161",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Vascular imaging",
    "subtopic": "Angiographic imaging",
    "chapter": "Renal angiography",
    "level": "Moderate",
    "prompt": "This selective angiogram is from a patient with fibromuscular dysplasia and hypertension. Which vascular territory is being examined?",
    "options": [
      "Pulmonary arteries",
      "Carotid arteries",
      "Renal arteries",
      "Coronary arteries"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Renal_artery_angiography_in_a_patient_with_fibromuscular_dysplasia_%281%29.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Renal_artery_angiography_in_a_patient_with_fibromuscular_dysplasia_%281%29.jpg",
      "alt": "Medical reference image",
      "filename": "Renal artery angiography in a patient with fibromuscular dysplasia (1).jpg",
      "author": "Zeina AR, Vladimir W, Barmeir E.",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Renal_artery_angiography_in_a_patient_with_fibromuscular_dysplasia_%281%29.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Contrast outlines the arterial supply to the kidneys.",
      "details": [
        "Fibromuscular dysplasia is a nonatherosclerotic, noninflammatory arteriopathy.",
        "Renal arterial narrowing can stimulate renin-mediated hypertension."
      ],
      "whyOthers": [
        {
          "option": "Coronary arteries",
          "reason": "These supply the myocardium."
        },
        {
          "option": "Pulmonary arteries",
          "reason": "These branch through the lungs."
        },
        {
          "option": "Carotid arteries",
          "reason": "These supply the head and neck."
        }
      ],
      "ruleOut": [
        "Coronary arteries: These supply the myocardium.",
        "Pulmonary arteries: These branch through the lungs.",
        "Carotid arteries: These supply the head and neck."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0167",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900162",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Urinary and scrotal imaging",
    "chapter": "Acute scrotum",
    "level": "Moderate",
    "prompt": "In this Doppler examination of acute testicular pain, what vascular finding most strongly supports torsion?",
    "options": [
      "Isolated hydrocele with preserved flow",
      "Diffuse increased arterial flow",
      "Normal symmetric low-resistance perfusion",
      "Reduced or absent intratesticular perfusion relative to the other side"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/44/Scrotal_ultrasonography_of_testicular_torsion.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Scrotal_ultrasonography_of_testicular_torsion.jpg",
      "alt": "Medical reference image",
      "filename": "Scrotal ultrasonography of testicular torsion.jpg",
      "author": "Chee-Wai Mak and Wen-Sheng Tzeng",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/44/Scrotal_ultrasonography_of_testicular_torsion.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Loss of testicular perfusion supports twisting of the spermatic cord.",
      "details": [
        "The whirlpool sign of the cord is another useful finding.",
        "Strong clinical suspicion warrants urgent surgical assessment even with equivocal ultrasound."
      ],
      "whyOthers": [
        {
          "option": "Diffuse increased arterial flow",
          "reason": "More typical of inflammation."
        },
        {
          "option": "Normal symmetric low-resistance perfusion",
          "reason": "Does not support complete torsion, although partial torsion remains possible."
        },
        {
          "option": "Isolated hydrocele with preserved flow",
          "reason": "Nonspecific and insufficient to establish torsion."
        }
      ],
      "ruleOut": [
        "Diffuse increased arterial flow: More typical of inflammation.",
        "Normal symmetric low-resistance perfusion: Does not support complete torsion, although partial torsion remains possible.",
        "Isolated hydrocele with preserved flow: Nonspecific and insufficient to establish torsion."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0168",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900163",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Cystic bone lesions",
    "level": "Moderate",
    "prompt": "What internal MRI feature in this expansile osseous lesion suggests an aneurysmal bone cyst?",
    "options": [
      "Uniform dense mineralization",
      "Fluid-fluid levels",
      "A single compact bone island",
      "Solid fatty marrow throughout"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Cisti_aneurismatica.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cisti_aneurismatica.jpg",
      "alt": "Medical reference image",
      "filename": "Cisti aneurismatica.jpg",
      "author": "Meryem Boubbou, Karima Atarraf, Lamiae Chater, Abderrahmane Afifi, Siham Tizniti",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Cisti_aneurismatica.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Layered blood products produce fluid-fluid levels within the lesion.",
      "details": [
        "The sign is not specific and can also occur in telangiectatic osteosarcoma.",
        "Solid enhancing nodules or aggressive destruction warrant careful evaluation."
      ],
      "whyOthers": [
        {
          "option": "Uniform dense mineralization",
          "reason": "Not characteristic of blood-filled cystic spaces."
        },
        {
          "option": "Solid fatty marrow throughout",
          "reason": "Would not explain the layered cystic compartments."
        },
        {
          "option": "A single compact bone island",
          "reason": "Would be uniformly low signal."
        }
      ],
      "ruleOut": [
        "Uniform dense mineralization: Not characteristic of blood-filled cystic spaces.",
        "Solid fatty marrow throughout: Would not explain the layered cystic compartments.",
        "A single compact bone island: Would be uniformly low signal."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0169",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900164",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain and CNS imaging",
    "chapter": "Traumatic axonal injury",
    "level": "Moderate",
    "prompt": "After high-energy trauma, this brain MRI demonstrates small hemorrhagic foci. Which location particularly supports diffuse axonal injury?",
    "options": [
      "Corpus callosum",
      "Pituitary fossa",
      "Paranasal sinuses",
      "Choroid plexus"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Diffuse_axonal_injury-_cMRT_nach_3_Tagen.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Diffuse_axonal_injury-_cMRT_nach_3_Tagen.jpg",
      "alt": "Medical reference image",
      "filename": "Diffuse axonal injury- cMRT nach 3 Tagen.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b6/Diffuse_axonal_injury-_cMRT_nach_3_Tagen.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Callosal microhemorrhages are typical of traumatic shear injury.",
      "details": [
        "Susceptibility-weighted imaging detects small hemorrhagic lesions.",
        "Nonhemorrhagic axonal lesions may be demonstrated by diffusion or FLAIR imaging."
      ],
      "whyOthers": [
        {
          "option": "Pituitary fossa",
          "reason": "Not a characteristic shear injury site."
        },
        {
          "option": "Choroid plexus",
          "reason": "Calcification or hemorrhage there is not the classic distribution."
        },
        {
          "option": "Paranasal sinuses",
          "reason": "Extracranial and unrelated to axonal shearing."
        }
      ],
      "ruleOut": [
        "Pituitary fossa: Not a characteristic shear injury site.",
        "Choroid plexus: Calcification or hemorrhage there is not the classic distribution.",
        "Paranasal sinuses: Extracranial and unrelated to axonal shearing."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0170",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900165",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Pharyngoesophageal diverticula",
    "level": "Moderate",
    "prompt": "The contrast-filled posterior pouch arises near the pharyngoesophageal junction. Through which weak area does it usually protrude?",
    "options": [
      "Foramen of Winslow",
      "Killian dehiscence",
      "Triangle of Hesselbach",
      "Morgagni foramen"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Zenkerdivertikel_SRT_001-07.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zenkerdivertikel_SRT_001-07.jpg",
      "alt": "Medical reference image",
      "filename": "Zenkerdivertikel SRT 001-07.jpg",
      "author": "Hellerhoff",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c5/Zenkerdivertikel_SRT_001-07.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Zenker diverticula protrude through the posterior hypopharyngeal muscular weak point.",
      "details": [
        "The pouch can retain food and cause regurgitation or aspiration.",
        "A barium swallow helps define its relationship to the cricopharyngeus."
      ],
      "whyOthers": [
        {
          "option": "Triangle of Hesselbach",
          "reason": "An inguinal wall landmark."
        },
        {
          "option": "Foramen of Winslow",
          "reason": "An abdominal peritoneal opening."
        },
        {
          "option": "Morgagni foramen",
          "reason": "An anterior diaphragmatic defect."
        }
      ],
      "ruleOut": [
        "Triangle of Hesselbach: An inguinal wall landmark.",
        "Foramen of Winslow: An abdominal peritoneal opening.",
        "Morgagni foramen: An anterior diaphragmatic defect."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0171",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900166",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Pediatric foreign body",
    "level": "Moderate",
    "prompt": "A toddler suddenly develops coughing while eating peanuts. Which mechanism best explains the asymmetric lung inflation on the radiograph?",
    "options": [
      "Bilateral surfactant deficiency",
      "Fixed tracheal stenosis",
      "Ball-valve bronchial obstruction",
      "Pleural fluid accumulation"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Erdnussaspiration_3j_-_Roe_pa_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Erdnussaspiration_3j_-_Roe_pa_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Erdnussaspiration 3j - Roe pa - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/ad/Erdnussaspiration_3j_-_Roe_pa_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A partially obstructing bronchial foreign body may admit air on inspiration but impede expiration.",
      "details": [
        "Most aspirated food is radiolucent.",
        "A normal chest radiograph cannot exclude aspiration; bronchoscopy may be needed."
      ],
      "whyOthers": [
        {
          "option": "Bilateral surfactant deficiency",
          "reason": "Would cause diffuse neonatal low-volume disease."
        },
        {
          "option": "Pleural fluid accumulation",
          "reason": "Increases opacity rather than causing unilateral air trapping."
        },
        {
          "option": "Fixed tracheal stenosis",
          "reason": "Generally affects ventilation of both lungs."
        }
      ],
      "ruleOut": [
        "Bilateral surfactant deficiency: Would cause diffuse neonatal low-volume disease.",
        "Pleural fluid accumulation: Increases opacity rather than causing unilateral air trapping.",
        "Fixed tracheal stenosis: Generally affects ventilation of both lungs."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0172",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900167",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Mass assessment",
    "level": "Moderate",
    "prompt": "Which feature of the mammographic mass shown most raises suspicion for malignancy?",
    "options": [
      "Irregular spiculated margins",
      "Smooth oval circumscription",
      "Thin complete radiolucent halo",
      "Uniform fat density"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/N%C3%B3dulo_BR_5_proyecci%C3%B3n_CC.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:N%C3%B3dulo_BR_5_proyecci%C3%B3n_CC.JPG",
      "alt": "Medical reference image",
      "filename": "Nódulo BR 5 proyección CC.JPG",
      "author": "SCiardullo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4f/N%C3%B3dulo_BR_5_proyecci%C3%B3n_CC.JPG",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Spiculation reflects radiating strands around an irregular mass.",
      "details": [
        "Diagnostic assessment should include prior imaging and targeted ultrasound.",
        "Suspicious morphology generally requires tissue diagnosis rather than reassurance based on size."
      ],
      "whyOthers": [
        {
          "option": "Thin complete radiolucent halo",
          "reason": "More often associated with circumscribed benign lesions."
        },
        {
          "option": "Uniform fat density",
          "reason": "Usually favors a benign fatty lesion."
        },
        {
          "option": "Smooth oval circumscription",
          "reason": "Less suspicious than spiculation."
        }
      ],
      "ruleOut": [
        "Thin complete radiolucent halo: More often associated with circumscribed benign lesions.",
        "Uniform fat density: Usually favors a benign fatty lesion.",
        "Smooth oval circumscription: Less suspicious than spiculation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0173",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900168",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Free intraperitoneal gas",
    "level": "Moderate",
    "prompt": "On this left lateral decubitus abdominal film, where should free intraperitoneal gas preferentially collect?",
    "options": [
      "Inside the urinary bladder",
      "Within the femoral marrow",
      "In the dependent left iliac fossa",
      "Between the liver and right abdominal wall"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Pneumoperitoneum_lateral_decubitus.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumoperitoneum_lateral_decubitus.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumoperitoneum lateral decubitus.jpg",
      "author": "Bill Rhodes",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c1/Pneumoperitoneum_lateral_decubitus.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Free gas rises to the nondependent right side, adjacent to the liver.",
      "details": [
        "This projection is useful when a patient cannot stand for an erect film.",
        "CT is more sensitive for small amounts of extraluminal gas and can help locate the source."
      ],
      "whyOthers": [
        {
          "option": "In the dependent left iliac fossa",
          "reason": "Free gas rises away from the dependent side."
        },
        {
          "option": "Inside the urinary bladder",
          "reason": "This would be intraluminal rather than free peritoneal gas."
        },
        {
          "option": "Within the femoral marrow",
          "reason": "Not a peritoneal compartment."
        }
      ],
      "ruleOut": [
        "In the dependent left iliac fossa: Free gas rises away from the dependent side.",
        "Inside the urinary bladder: This would be intraluminal rather than free peritoneal gas.",
        "Within the femoral marrow: Not a peritoneal compartment."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0174",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900169",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Adnexal mass",
    "level": "Moderate",
    "prompt": "Which description best characterizes the large pelvic lesion on this CT?",
    "options": [
      "Simple homogeneous bladder distension",
      "Isolated colonic gas",
      "Complex adnexal mass with solid and cystic components",
      "Normal small ovary"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Ovarian_Squamous_Carcinoma_Tumor.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ovarian_Squamous_Carcinoma_Tumor.jpg",
      "alt": "Medical reference image",
      "filename": "Ovarian Squamous Carcinoma Tumor.jpg",
      "author": "Yan Luo and Ce Bian",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/49/Ovarian_Squamous_Carcinoma_Tumor.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The complex pelvic mass has features requiring further characterization rather than a simple cyst diagnosis.",
      "details": [
        "MRI or targeted ultrasound may help determine origin and composition.",
        "Histology, not CT morphology alone, establishes the reported tumor subtype."
      ],
      "whyOthers": [
        {
          "option": "Simple homogeneous bladder distension",
          "reason": "A bladder should have a recognizable midline urinary location and simple contents."
        },
        {
          "option": "Isolated colonic gas",
          "reason": "Gas would be much lower in attenuation."
        },
        {
          "option": "Normal small ovary",
          "reason": "The mass greatly exceeds normal ovarian size."
        }
      ],
      "ruleOut": [
        "Simple homogeneous bladder distension: A bladder should have a recognizable midline urinary location and simple contents.",
        "Isolated colonic gas: Gas would be much lower in attenuation.",
        "Normal small ovary: The mass greatly exceeds normal ovarian size."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0175",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900170",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Systemic breast edema",
    "level": "Moderate",
    "prompt": "The bilateral mammograms are from a patient with generalized anasarca. Which imaging pattern is most consistent with systemic fluid overload?",
    "options": [
      "Isolated unilateral spiculated nodule",
      "Clustered fine linear calcifications",
      "Focal fat-containing mass",
      "Diffuse bilateral skin and trabecular thickening"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Mammographie_bei_Anarsarka_74jw_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mammographie_bei_Anarsarka_74jw_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Mammographie bei Anarsarka 74jw - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/0f/Mammographie_bei_Anarsarka_74jw_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Generalized edema can thicken breast skin and supporting trabeculae on both sides.",
      "details": [
        "Comparison with previous examinations helps establish a new diffuse process.",
        "Persistent unilateral edema requires assessment for local obstruction or inflammatory carcinoma."
      ],
      "whyOthers": [
        {
          "option": "Isolated unilateral spiculated nodule",
          "reason": "More concerning for a focal lesion."
        },
        {
          "option": "Clustered fine linear calcifications",
          "reason": "A ductal malignant pattern rather than edema."
        },
        {
          "option": "Focal fat-containing mass",
          "reason": "Does not explain bilateral diffuse change."
        }
      ],
      "ruleOut": [
        "Isolated unilateral spiculated nodule: More concerning for a focal lesion.",
        "Clustered fine linear calcifications: A ductal malignant pattern rather than edema.",
        "Focal fat-containing mass: Does not explain bilateral diffuse change."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0176",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900171",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Benign calcifications",
    "level": "Moderate",
    "prompt": "Which calcification morphology in this mammogram favors a benign process?",
    "options": [
      "Coarse rim and large rod-like calcifications",
      "Fine pleomorphic clustered calcifications",
      "New fine segmental calcifications",
      "Fine linear branching calcifications"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Liponekrosen_und_Plasmazellmastitis_93jw_-_Mammographie_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Liponekrosen_und_Plasmazellmastitis_93jw_-_Mammographie_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Liponekrosen und Plasmazellmastitis 93jw - Mammographie - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/81/Liponekrosen_und_Plasmazellmastitis_93jw_-_Mammographie_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Coarse rim calcifications can result from fat necrosis, while large rods may reflect secretory disease.",
      "details": [
        "Morphology and distribution are evaluated separately in BI-RADS.",
        "Stability and clinical history further inform assessment."
      ],
      "whyOthers": [
        {
          "option": "Fine linear branching calcifications",
          "reason": "May indicate intraductal malignancy."
        },
        {
          "option": "Fine pleomorphic clustered calcifications",
          "reason": "Often warrant suspicious assessment."
        },
        {
          "option": "New fine segmental calcifications",
          "reason": "Can reflect a ductal distribution of disease."
        }
      ],
      "ruleOut": [
        "Fine linear branching calcifications: May indicate intraductal malignancy.",
        "Fine pleomorphic clustered calcifications: Often warrant suspicious assessment.",
        "New fine segmental calcifications: Can reflect a ductal distribution of disease."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0177",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900172",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Implant complications",
    "level": "Moderate",
    "prompt": "What accounts for the curvilinear radiopaque outlines surrounding the breast implants on this radiograph?",
    "options": [
      "Costal cartilage mineralization",
      "Diffuse pulmonary calcification",
      "Calcified pleural plaques",
      "Calcification of the fibrous implant capsules"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Kalzifizierende_Kapselfibrose_Mammaimplantate_80W_-_CR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kalzifizierende_Kapselfibrose_Mammaimplantate_80W_-_CR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Kalzifizierende Kapselfibrose Mammaimplantate 80W - CR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6c/Kalzifizierende_Kapselfibrose_Mammaimplantate_80W_-_CR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Long-standing fibrous capsules around implants may become calcified.",
      "details": [
        "Capsular contracture can distort the breast and cause discomfort.",
        "Implant integrity is evaluated with appropriate ultrasound or MRI when indicated."
      ],
      "whyOthers": [
        {
          "option": "Diffuse pulmonary calcification",
          "reason": "Would lie within the lung fields."
        },
        {
          "option": "Calcified pleural plaques",
          "reason": "Follow pleural surfaces rather than implant contours."
        },
        {
          "option": "Costal cartilage mineralization",
          "reason": "Follows rib cartilage anatomy."
        }
      ],
      "ruleOut": [
        "Diffuse pulmonary calcification: Would lie within the lung fields.",
        "Calcified pleural plaques: Follow pleural surfaces rather than implant contours.",
        "Costal cartilage mineralization: Follows rib cartilage anatomy."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0178",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900173",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Head and neck imaging",
    "subtopic": "Neck imaging",
    "chapter": "Cystic cervical nodes",
    "level": "Moderate",
    "prompt": "This MRI and ultrasound show a cystic lateral cervical node in an adult. Which thyroid malignancy is a recognized source of cystic nodal metastases?",
    "options": [
      "Benign thyroid colloid nodule",
      "Pituitary adenoma",
      "Papillary thyroid carcinoma",
      "Basal cell carcinoma of the skin"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Zystische_Metastase_eines_papillaeren_Schilddruesenkarzinoms_34W_-_MR_und_Sonografie_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Zystische_Metastase_eines_papillaeren_Schilddruesenkarzinoms_34W_-_MR_und_Sonografie_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Zystische Metastase eines papillaeren Schilddruesenkarzinoms 34W - MR und Sonografie - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b2/Zystische_Metastase_eines_papillaeren_Schilddruesenkarzinoms_34W_-_MR_und_Sonografie_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Papillary thyroid carcinoma can produce cystic cervical lymph node metastases.",
      "details": [
        "A cystic lateral neck lesion in an adult should not automatically be labeled a branchial cyst.",
        "Ultrasound of the thyroid and targeted sampling, including thyroglobulin washout when appropriate, may assist diagnosis."
      ],
      "whyOthers": [
        {
          "option": "Basal cell carcinoma of the skin",
          "reason": "Not a typical cause of this cystic nodal pattern."
        },
        {
          "option": "Pituitary adenoma",
          "reason": "Does not characteristically spread to cervical nodes."
        },
        {
          "option": "Benign thyroid colloid nodule",
          "reason": "Does not metastasize."
        }
      ],
      "ruleOut": [
        "Basal cell carcinoma of the skin: Not a typical cause of this cystic nodal pattern.",
        "Pituitary adenoma: Does not characteristically spread to cervical nodes.",
        "Benign thyroid colloid nodule: Does not metastasize."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0179",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900174",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Intrauterine device localization",
    "level": "Moderate",
    "prompt": "A patient has missing contraceptive strings. Which radiopaque foreign body is visible on this abdominal radiograph?",
    "options": [
      "Surgical hip prosthesis",
      "Vascular filter",
      "Intrauterine contraceptive device",
      "Ureteric double-J stent"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/1a/X-ray_of_abdomen_with_perforated_IUD.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_abdomen_with_perforated_IUD.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of abdomen with perforated IUD.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/1a/X-ray_of_abdomen_with_perforated_IUD.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The T-shaped device is an intrauterine contraceptive device.",
      "details": [
        "Radiography establishes that a radiopaque device is retained but may not prove its precise uterine location.",
        "Ultrasound or cross-sectional imaging can help distinguish intrauterine from extrauterine placement."
      ],
      "whyOthers": [
        {
          "option": "Ureteric double-J stent",
          "reason": "Usually has a long tubular configuration with curled ends."
        },
        {
          "option": "Vascular filter",
          "reason": "Typically lies along the inferior vena cava."
        },
        {
          "option": "Surgical hip prosthesis",
          "reason": "Would be centered on the femoral head and acetabulum."
        }
      ],
      "ruleOut": [
        "Ureteric double-J stent: Usually has a long tubular configuration with curled ends.",
        "Vascular filter: Typically lies along the inferior vena cava.",
        "Surgical hip prosthesis: Would be centered on the femoral head and acetabulum."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0180",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900175",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Pulmonary metastases",
    "level": "Moderate",
    "prompt": "In a patient with known pancreatic carcinoma, what pattern is represented by the multiple rounded pulmonary opacities on this radiograph?",
    "options": [
      "Isolated pleural effusion",
      "Lobar airspace consolidation",
      "Diffuse emphysema",
      "Hematogenous pulmonary metastases"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Lungenmetastasen_bei_Pankreaskarzinom_im_Roentgenbild_des_Thorax_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lungenmetastasen_bei_Pankreaskarzinom_im_Roentgenbild_des_Thorax_001.jpg",
      "alt": "Medical reference image",
      "filename": "Lungenmetastasen bei Pankreaskarzinom im Roentgenbild des Thorax 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/fc/Lungenmetastasen_bei_Pankreaskarzinom_im_Roentgenbild_des_Thorax_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Multiple rounded nodules in a patient with a known malignancy suggest hematogenous spread.",
      "details": [
        "CT is more sensitive than radiography for small lung metastases.",
        "Infection and inflammatory nodules remain differential diagnoses when the clinical context is uncertain."
      ],
      "whyOthers": [
        {
          "option": "Lobar airspace consolidation",
          "reason": "Usually forms a confluent regional opacity."
        },
        {
          "option": "Isolated pleural effusion",
          "reason": "Produces dependent fluid opacity."
        },
        {
          "option": "Diffuse emphysema",
          "reason": "Produces hyperlucency and vascular attenuation."
        }
      ],
      "ruleOut": [
        "Lobar airspace consolidation: Usually forms a confluent regional opacity.",
        "Isolated pleural effusion: Produces dependent fluid opacity.",
        "Diffuse emphysema: Produces hyperlucency and vascular attenuation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0181",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900176",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Cardiothoracic imaging",
    "subtopic": "Cardiac and thoracic imaging",
    "chapter": "Pericardial fluid",
    "level": "Moderate",
    "prompt": "The chest film has a globular cardiac contour and the CT demonstrates surrounding low-attenuation fluid. Which examination best assesses whether this fluid causes tamponade physiology?",
    "options": [
      "Noncontrast head CT",
      "Echocardiography",
      "Mammography",
      "Abdominal radiograph"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/29/Perikarderguss_mit_typischer_Bocksbeutelform_des_Herzschattens_85W_-_CR_und_CT_koronar_und_axial_nativ_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Perikarderguss_mit_typischer_Bocksbeutelform_des_Herzschattens_85W_-_CR_und_CT_koronar_und_axial_nativ_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Perikarderguss mit typischer Bocksbeutelform des Herzschattens 85W - CR und CT koronar und axial nativ - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/29/Perikarderguss_mit_typischer_Bocksbeutelform_des_Herzschattens_85W_-_CR_und_CT_koronar_und_axial_nativ_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Echocardiography evaluates chamber collapse and respiratory variation in filling in pericardial effusion.",
      "details": [
        "Effusion size alone does not determine tamponade risk; rate of accumulation matters.",
        "Clinical hemodynamic assessment remains essential."
      ],
      "whyOthers": [
        {
          "option": "Mammography",
          "reason": "Does not assess cardiac filling."
        },
        {
          "option": "Noncontrast head CT",
          "reason": "Does not image cardiac dynamics."
        },
        {
          "option": "Abdominal radiograph",
          "reason": "Cannot assess chamber collapse or Doppler flow."
        }
      ],
      "ruleOut": [
        "Mammography: Does not assess cardiac filling.",
        "Noncontrast head CT: Does not image cardiac dynamics.",
        "Abdominal radiograph: Cannot assess chamber collapse or Doppler flow."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0182",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900177",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Hepatobiliary imaging",
    "subtopic": "Liver and biliary imaging",
    "chapter": "Gallbladder ultrasound",
    "level": "Moderate",
    "prompt": "In this gallbladder ultrasound, which additional bedside ultrasound finding would most support acute cholecystitis rather than incidental stones?",
    "options": [
      "Absent tenderness at every site",
      "Posterior enhancement alone",
      "A normal common bile duct diameter alone",
      "Maximal tenderness under the probe over the gallbladder"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/76/Ultrasonography_of_cholecystitis.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ultrasonography_of_cholecystitis.jpg",
      "alt": "Medical reference image",
      "filename": "Ultrasonography of cholecystitis.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/76/Ultrasonography_of_cholecystitis.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A sonographic Murphy sign localizes tenderness to the imaged gallbladder.",
      "details": [
        "Gallbladder wall thickening is nonspecific and also occurs with systemic edema.",
        "Stone impaction, hyperemia and pericholecystic fluid can add diagnostic support."
      ],
      "whyOthers": [
        {
          "option": "Absent tenderness at every site",
          "reason": "Does not support focal inflammation."
        },
        {
          "option": "Posterior enhancement alone",
          "reason": "Nonspecific for fluid-containing structures."
        },
        {
          "option": "A normal common bile duct diameter alone",
          "reason": "Does not distinguish uncomplicated stones from cholecystitis."
        }
      ],
      "ruleOut": [
        "Absent tenderness at every site: Does not support focal inflammation.",
        "Posterior enhancement alone: Nonspecific for fluid-containing structures.",
        "A normal common bile duct diameter alone: Does not distinguish uncomplicated stones from cholecystitis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0183",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900178",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Urinary and scrotal imaging",
    "chapter": "Obstructive nephropathy",
    "level": "Moderate",
    "prompt": "In the contrast CT of distal ureteric obstruction shown, which renal enhancement abnormality is a secondary sign of obstruction?",
    "options": [
      "Uniform early enhancement of both kidneys",
      "Only cortical calcification",
      "Delayed or reduced ipsilateral nephrogram",
      "Isolated adrenal enhancement"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Praevesikales_Harnleiterkonkrement_mit_Harnstau_und_Minderperfusion_der_Niere_26M_-_CT_coronar_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Praevesikales_Harnleiterkonkrement_mit_Harnstau_und_Minderperfusion_der_Niere_26M_-_CT_coronar_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Praevesikales Harnleiterkonkrement mit Harnstau und Minderperfusion der Niere 26M - CT coronar KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/7a/Praevesikales_Harnleiterkonkrement_mit_Harnstau_und_Minderperfusion_der_Niere_26M_-_CT_coronar_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Acute ureteric obstruction may produce delayed or reduced enhancement in the affected kidney.",
      "details": [
        "Hydroureter and collecting-system dilation are additional secondary findings.",
        "The presence of infection with obstruction requires urgent clinical management."
      ],
      "whyOthers": [
        {
          "option": "Uniform early enhancement of both kidneys",
          "reason": "Does not demonstrate the asymmetric functional effect."
        },
        {
          "option": "Isolated adrenal enhancement",
          "reason": "Unrelated to urinary drainage."
        },
        {
          "option": "Only cortical calcification",
          "reason": "Not the characteristic acute functional finding."
        }
      ],
      "ruleOut": [
        "Uniform early enhancement of both kidneys: Does not demonstrate the asymmetric functional effect.",
        "Isolated adrenal enhancement: Unrelated to urinary drainage.",
        "Only cortical calcification: Not the characteristic acute functional finding."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0184",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900179",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Hepatobiliary imaging",
    "subtopic": "Liver and biliary imaging",
    "chapter": "Biliary obstruction",
    "level": "Moderate",
    "prompt": "The CT of pancreatic head malignancy shows branching low-attenuation structures within the liver. What do these represent?",
    "options": [
      "Portal venous gas",
      "Hepatic calcifications",
      "Normal hepatic trabeculae",
      "Dilated intrahepatic bile ducts"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/79/Cholestase_bei_Pankreaskopfkarzinom_77W_-_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cholestase_bei_Pankreaskopfkarzinom_77W_-_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Cholestase bei Pankreaskopfkarzinom 77W - CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/79/Cholestase_bei_Pankreaskopfkarzinom_77W_-_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Upstream intrahepatic ducts dilate when bile drainage is obstructed distally.",
      "details": [
        "Pancreatic head tumors can obstruct the distal common bile duct.",
        "MRCP can map the level and extent of biliary obstruction without ionizing radiation."
      ],
      "whyOthers": [
        {
          "option": "Portal venous gas",
          "reason": "Would have gas attenuation rather than fluid-filled ducts."
        },
        {
          "option": "Hepatic calcifications",
          "reason": "Would be bright on CT."
        },
        {
          "option": "Normal hepatic trabeculae",
          "reason": "Not a branching low-attenuation ductal pattern."
        }
      ],
      "ruleOut": [
        "Portal venous gas: Would have gas attenuation rather than fluid-filled ducts.",
        "Hepatic calcifications: Would be bright on CT.",
        "Normal hepatic trabeculae: Not a branching low-attenuation ductal pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0185",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900180",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Large bowel obstruction",
    "level": "Moderate",
    "prompt": "The abdominal radiographs and CT demonstrate a distended colon proximal to an obstructing descending colonic mass. Which structure is especially at risk of perforation if the ileocecal valve is competent?",
    "options": [
      "Cecum",
      "Esophagus",
      "Gallbladder",
      "Appendix alone"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/72/Dickdarmileus_bei_hochgradig_stenosierendem_Deszendenskarzinom_91M_-_CR_Linksseitenlage_und_ap_und_CT_koronar_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dickdarmileus_bei_hochgradig_stenosierendem_Deszendenskarzinom_91M_-_CR_Linksseitenlage_und_ap_und_CT_koronar_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Dickdarmileus bei hochgradig stenosierendem Deszendenskarzinom 91M - CR Linksseitenlage und ap und CT koronar - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/72/Dickdarmileus_bei_hochgradig_stenosierendem_Deszendenskarzinom_91M_-_CR_Linksseitenlage_und_ap_und_CT_koronar_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A competent ileocecal valve creates a closed-loop obstruction with maximal wall tension often at the cecum.",
      "details": [
        "CT can localize the transition point and identify ischemic changes.",
        "Marked distension with tenderness or systemic illness warrants urgent evaluation."
      ],
      "whyOthers": [
        {
          "option": "Esophagus",
          "reason": "Not part of the closed colonic loop."
        },
        {
          "option": "Appendix alone",
          "reason": "Not the principal large-diameter compartment at risk."
        },
        {
          "option": "Gallbladder",
          "reason": "Not in the obstructed bowel circuit."
        }
      ],
      "ruleOut": [
        "Esophagus: Not part of the closed colonic loop.",
        "Appendix alone: Not the principal large-diameter compartment at risk.",
        "Gallbladder: Not in the obstructed bowel circuit."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0186",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900181",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Colitis complications",
    "level": "Moderate",
    "prompt": "A patient with ulcerative colitis and systemic toxicity has the marked colonic dilatation shown. Which complication must be recognized?",
    "options": [
      "Pyloric stenosis",
      "Toxic megacolon",
      "Uncomplicated constipation",
      "Achalasia"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Toxisches_Megacolon_bei_Colitis_ulcerosa.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Toxisches_Megacolon_bei_Colitis_ulcerosa.jpg",
      "alt": "Medical reference image",
      "filename": "Toxisches Megacolon bei Colitis ulcerosa.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/d/d3/Toxisches_Megacolon_bei_Colitis_ulcerosa.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Nonobstructive colonic dilation in severe colitis with systemic toxicity suggests toxic megacolon.",
      "details": [
        "Transverse colonic diameter above approximately 6 cm is a common imaging criterion.",
        "Perforation and worsening sepsis are important complications."
      ],
      "whyOthers": [
        {
          "option": "Uncomplicated constipation",
          "reason": "Does not explain severe inflammatory systemic toxicity."
        },
        {
          "option": "Achalasia",
          "reason": "A disorder of the esophagus."
        },
        {
          "option": "Pyloric stenosis",
          "reason": "A gastric outlet disorder."
        }
      ],
      "ruleOut": [
        "Uncomplicated constipation: Does not explain severe inflammatory systemic toxicity.",
        "Achalasia: A disorder of the esophagus.",
        "Pyloric stenosis: A gastric outlet disorder."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0187",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900182",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Chronic inflammatory bowel disease",
    "level": "Moderate",
    "prompt": "What structural change produces the smooth pipe-like colonic appearance in this contrast study?",
    "options": [
      "Isolated small bowel villous atrophy",
      "Loss of normal haustration",
      "Multiple large diverticula",
      "Markedly increased haustral folds"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/26/Colitis_ulcerosa_-_Haustrenverlust_-_Fahrradschlauch.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Colitis_ulcerosa_-_Haustrenverlust_-_Fahrradschlauch.jpg",
      "alt": "Medical reference image",
      "filename": "Colitis ulcerosa - Haustrenverlust - Fahrradschlauch.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/26/Colitis_ulcerosa_-_Haustrenverlust_-_Fahrradschlauch.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Chronic ulcerative colitis may cause loss of haustra and shortening of the colon.",
      "details": [
        "The resulting appearance is called a lead-pipe colon.",
        "Long-standing extensive colitis increases colorectal cancer risk and requires appropriate surveillance."
      ],
      "whyOthers": [
        {
          "option": "Markedly increased haustral folds",
          "reason": "Would give a more segmented contour."
        },
        {
          "option": "Isolated small bowel villous atrophy",
          "reason": "Cannot explain the colonic appearance."
        },
        {
          "option": "Multiple large diverticula",
          "reason": "Would create outpouchings rather than a smooth contour."
        }
      ],
      "ruleOut": [
        "Markedly increased haustral folds: Would give a more segmented contour.",
        "Isolated small bowel villous atrophy: Cannot explain the colonic appearance.",
        "Multiple large diverticula: Would create outpouchings rather than a smooth contour."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0188",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900183",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Intracapsular hip fracture",
    "level": "Moderate",
    "prompt": "Which blood supply is particularly at risk from the displaced intracapsular fracture shown?",
    "options": [
      "Retinacular branches of the medial femoral circumflex artery",
      "Inferior epigastric artery",
      "Popliteal artery",
      "Anterior tibial artery"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Mediale_Schenkelhalsfraktur_links_83W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mediale_Schenkelhalsfraktur_links_83W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Mediale Schenkelhalsfraktur links 83W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Mediale_Schenkelhalsfraktur_links_83W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Intracapsular femoral neck fractures can disrupt retinacular vessels supplying the femoral head.",
      "details": [
        "Displacement increases the risk of osteonecrosis and nonunion.",
        "Treatment choices depend on patient factors, fracture morphology and displacement."
      ],
      "whyOthers": [
        {
          "option": "Inferior epigastric artery",
          "reason": "Supplies the anterior abdominal wall."
        },
        {
          "option": "Popliteal artery",
          "reason": "Lies behind the knee."
        },
        {
          "option": "Anterior tibial artery",
          "reason": "Supplies the anterior leg."
        }
      ],
      "ruleOut": [
        "Inferior epigastric artery: Supplies the anterior abdominal wall.",
        "Popliteal artery: Lies behind the knee.",
        "Anterior tibial artery: Supplies the anterior leg."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0189",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900184",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Axial spondyloarthritis",
    "level": "Moderate",
    "prompt": "Which combination on these spinal and pelvic films supports advanced ankylosing spondylitis?",
    "options": [
      "Multiple vertebral compression fractures alone",
      "Isolated disc narrowing with normal sacroiliac joints",
      "Diffuse metaphyseal cupping",
      "Marginal vertebral bridging and sacroiliac ankylosis"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/08/Iliosakrale_Ankylose_und_Bambusstab_bei_Morbus_Bechterew.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Iliosakrale_Ankylose_und_Bambusstab_bei_Morbus_Bechterew.jpg",
      "alt": "Medical reference image",
      "filename": "Iliosakrale Ankylose und Bambusstab bei Morbus Bechterew.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/08/Iliosakrale_Ankylose_und_Bambusstab_bei_Morbus_Bechterew.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Spinal syndesmophytes together with sacroiliac fusion support advanced axial spondyloarthritis.",
      "details": [
        "MRI can identify active sacroiliitis before radiographic ankylosis.",
        "A rigid ankylosed spine is susceptible to unstable fractures after relatively minor trauma."
      ],
      "whyOthers": [
        {
          "option": "Isolated disc narrowing with normal sacroiliac joints",
          "reason": "More compatible with ordinary degeneration."
        },
        {
          "option": "Multiple vertebral compression fractures alone",
          "reason": "Does not explain the characteristic bridging."
        },
        {
          "option": "Diffuse metaphyseal cupping",
          "reason": "A feature of defective mineralization in children."
        }
      ],
      "ruleOut": [
        "Isolated disc narrowing with normal sacroiliac joints: More compatible with ordinary degeneration.",
        "Multiple vertebral compression fractures alone: Does not explain the characteristic bridging.",
        "Diffuse metaphyseal cupping: A feature of defective mineralization in children."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0190",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900185",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Osteoblastic disease",
    "level": "Moderate",
    "prompt": "The pelvic film in a man with prostate carcinoma shows multifocal increased osseous density. Which metastatic response predominates?",
    "options": [
      "Osteoblastic sclerosis",
      "Periarticular osteoporosis",
      "Growth plate widening",
      "Pure osteolysis"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/01/Prostata-Ca_ossaere_Metastasen_Becken.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Prostata-Ca_ossaere_Metastasen_Becken.jpg",
      "alt": "Medical reference image",
      "filename": "Prostata-Ca ossaere Metastasen Becken.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/01/Prostata-Ca_ossaere_Metastasen_Becken.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Prostate cancer commonly produces osteoblastic skeletal metastases.",
      "details": [
        "The axial skeleton is a frequent site of spread.",
        "Bone scintigraphy reflects osteoblastic turnover rather than tumor cells directly."
      ],
      "whyOthers": [
        {
          "option": "Pure osteolysis",
          "reason": "Would reduce focal bone density."
        },
        {
          "option": "Periarticular osteoporosis",
          "reason": "Is a different, joint-centered pattern."
        },
        {
          "option": "Growth plate widening",
          "reason": "A pediatric finding unrelated to metastatic disease."
        }
      ],
      "ruleOut": [
        "Pure osteolysis: Would reduce focal bone density.",
        "Periarticular osteoporosis: Is a different, joint-centered pattern.",
        "Growth plate widening: A pediatric finding unrelated to metastatic disease."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0191",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900186",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Pediatric incomplete fracture",
    "level": "Moderate",
    "prompt": "What type of incomplete fracture is represented by the focal distal radial cortical bulging?",
    "options": [
      "Salter-Harris IV fracture",
      "Torus fracture",
      "Complete transverse fracture",
      "Plastic bowing alone"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wulstfraktur_des_distalen_Radius_6M_-_CR_2_Ebenen_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wulstfraktur_des_distalen_Radius_6M_-_CR_2_Ebenen_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Wulstfraktur des distalen Radius 6M - CR 2 Ebenen - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/fa/Wulstfraktur_des_distalen_Radius_6M_-_CR_2_Ebenen_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A compressive force can buckle the pliable pediatric cortex without complete disruption.",
      "details": [
        "Stable distal radius torus fractures are often treated with a removable splint.",
        "A cortical breach or physeal extension should prompt reconsideration of the classification."
      ],
      "whyOthers": [
        {
          "option": "Complete transverse fracture",
          "reason": "Would disrupt both cortices."
        },
        {
          "option": "Plastic bowing alone",
          "reason": "Produces curvature without the focal buckling pattern."
        },
        {
          "option": "Salter-Harris IV fracture",
          "reason": "Traverses metaphysis, physis and epiphysis."
        }
      ],
      "ruleOut": [
        "Complete transverse fracture: Would disrupt both cortices.",
        "Plastic bowing alone: Produces curvature without the focal buckling pattern.",
        "Salter-Harris IV fracture: Traverses metaphysis, physis and epiphysis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0192",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900187",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric thoracic imaging",
    "subtopic": "Neonatal chest imaging",
    "chapter": "Neonatal respiratory distress",
    "level": "Moderate",
    "prompt": "Which lung volume pattern, combined with the diffuse granular opacity on this premature infant film, favors surfactant deficiency?",
    "options": [
      "Isolated unilateral overexpansion",
      "Marked hyperinflation",
      "Reduced lung volumes",
      "Normal lungs with isolated cardiomegaly"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/bf/X-ray_of_infant_respiratory_distress_syndrome_%28IRDS%29.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_infant_respiratory_distress_syndrome_%28IRDS%29.png",
      "alt": "Medical reference image",
      "filename": "X-ray of infant respiratory distress syndrome (IRDS).png",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/bf/X-ray_of_infant_respiratory_distress_syndrome_%28IRDS%29.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Surfactant deficiency produces widespread alveolar collapse and reduced lung volumes.",
      "details": [
        "Air bronchograms may be prominent against the diffuse granular background.",
        "Antenatal corticosteroids reduce the risk of neonatal respiratory distress syndrome in appropriate settings."
      ],
      "whyOthers": [
        {
          "option": "Marked hyperinflation",
          "reason": "More typical of air trapping or meconium aspiration."
        },
        {
          "option": "Isolated unilateral overexpansion",
          "reason": "Suggests a focal obstructive process."
        },
        {
          "option": "Normal lungs with isolated cardiomegaly",
          "reason": "Does not fit diffuse surfactant-related disease."
        }
      ],
      "ruleOut": [
        "Marked hyperinflation: More typical of air trapping or meconium aspiration.",
        "Isolated unilateral overexpansion: Suggests a focal obstructive process.",
        "Normal lungs with isolated cardiomegaly: Does not fit diffuse surfactant-related disease."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0193",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900188",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric thoracic imaging",
    "subtopic": "Neonatal chest imaging",
    "chapter": "Meconium aspiration",
    "level": "Moderate",
    "prompt": "A term newborn has respiratory distress and the patchy asymmetric opacities shown. Which diagnosis is most likely given meconium-stained amniotic fluid?",
    "options": [
      "Hyaline membrane disease",
      "Uncomplicated transient tachypnea",
      "Isolated pneumothorax",
      "Meconium aspiration syndrome"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/93/Mekoniumaspiration_bei_Neugeborenen_im_Roentgenbild_0W_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mekoniumaspiration_bei_Neugeborenen_im_Roentgenbild_0W_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Mekoniumaspiration bei Neugeborenen im Roentgenbild 0W - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/93/Mekoniumaspiration_bei_Neugeborenen_im_Roentgenbild_0W_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Meconium causes airway obstruction and chemical pneumonitis, producing heterogeneous opacities.",
      "details": [
        "Air trapping may coexist with atelectasis.",
        "Air leak and persistent pulmonary hypertension are recognized complications."
      ],
      "whyOthers": [
        {
          "option": "Hyaline membrane disease",
          "reason": "Usually affects premature infants and has a more uniform low-volume pattern."
        },
        {
          "option": "Isolated pneumothorax",
          "reason": "Would show pleural air rather than patchy parenchymal disease."
        },
        {
          "option": "Uncomplicated transient tachypnea",
          "reason": "Typically shows interstitial fluid and fissural fluid rather than coarse patchy disease."
        }
      ],
      "ruleOut": [
        "Hyaline membrane disease: Usually affects premature infants and has a more uniform low-volume pattern.",
        "Isolated pneumothorax: Would show pleural air rather than patchy parenchymal disease.",
        "Uncomplicated transient tachypnea: Typically shows interstitial fluid and fissural fluid rather than coarse patchy disease."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0194",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900189",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Transitional ankle fracture",
    "level": "Moderate",
    "prompt": "The CT shows an anterolateral distal tibial epiphyseal fracture in an adolescent. Which Salter-Harris category fits a Tillaux fracture?",
    "options": [
      "Type I",
      "Type II",
      "Type III",
      "Type V"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Tillaux-Fraktur_11jw_-_CT_cor_sag_ax_-_001.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tillaux-Fraktur_11jw_-_CT_cor_sag_ax_-_001.png",
      "alt": "Medical reference image",
      "filename": "Tillaux-Fraktur 11jw - CT cor sag ax - 001.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2e/Tillaux-Fraktur_11jw_-_CT_cor_sag_ax_-_001.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A Tillaux fracture extends through the residual open physis and epiphysis into the joint.",
      "details": [
        "It occurs during asymmetric closure of the distal tibial growth plate.",
        "CT helps quantify articular displacement for treatment planning."
      ],
      "whyOthers": [
        {
          "option": "Type I",
          "reason": "Remains confined to the physis."
        },
        {
          "option": "Type II",
          "reason": "Extends into the metaphysis, not the epiphysis."
        },
        {
          "option": "Type V",
          "reason": "Represents physeal compression."
        }
      ],
      "ruleOut": [
        "Type I: Remains confined to the physis.",
        "Type II: Extends into the metaphysis, not the epiphysis.",
        "Type V: Represents physeal compression."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0195",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900190",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric thoracic imaging",
    "subtopic": "Neonatal chest imaging",
    "chapter": "Congenital diaphragmatic hernia",
    "level": "Moderate",
    "prompt": "What does the enteric tube projecting into the left hemithorax indicate in this neonatal film?",
    "options": [
      "Right main bronchial intubation",
      "Normal gastric position",
      "Isolated pleural effusion",
      "Intrathoracic stomach through a diaphragmatic defect"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/59/Kongenitale_Zwerchfellhernie_links_-_Roe_ap_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kongenitale_Zwerchfellhernie_links_-_Roe_ap_001.jpg",
      "alt": "Medical reference image",
      "filename": "Kongenitale Zwerchfellhernie links - Roe ap 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/59/Kongenitale_Zwerchfellhernie_links_-_Roe_ap_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An enteric tube coiled within intrathoracic stomach supports congenital diaphragmatic hernia.",
      "details": [
        "Posterolateral defects are classically called Bochdalek hernias.",
        "Pulmonary hypoplasia and pulmonary hypertension determine much of the clinical severity."
      ],
      "whyOthers": [
        {
          "option": "Normal gastric position",
          "reason": "The stomach should be below the diaphragm."
        },
        {
          "option": "Right main bronchial intubation",
          "reason": "An enteric tube in an intrathoracic stomach follows a different course."
        },
        {
          "option": "Isolated pleural effusion",
          "reason": "Does not relocate the stomach."
        }
      ],
      "ruleOut": [
        "Normal gastric position: The stomach should be below the diaphragm.",
        "Right main bronchial intubation: An enteric tube in an intrathoracic stomach follows a different course.",
        "Isolated pleural effusion: Does not relocate the stomach."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0196",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900191",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain and CNS imaging",
    "chapter": "Intracranial metastatic disease",
    "level": "Moderate",
    "prompt": "In a patient with breast cancer, what is the most likely explanation for the multiple enhancing intracranial nodules shown?",
    "options": [
      "Single pituitary macroadenoma",
      "Diffuse axonal injury",
      "Normal choroid plexus enhancement",
      "Brain metastases"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/38/BC_-_Hirnmetastasen_MRT_T1KM_ax.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:BC_-_Hirnmetastasen_MRT_T1KM_ax.jpg",
      "alt": "Medical reference image",
      "filename": "BC - Hirnmetastasen MRT T1KM ax.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/38/BC_-_Hirnmetastasen_MRT_T1KM_ax.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Multiple enhancing parenchymal lesions in a patient with systemic cancer favor metastases.",
      "details": [
        "Metastases often occur near the gray-white junction and can produce vasogenic edema.",
        "Contrast-enhanced MRI is more sensitive than unenhanced CT for small metastases."
      ],
      "whyOthers": [
        {
          "option": "Single pituitary macroadenoma",
          "reason": "Would be centered on the sella."
        },
        {
          "option": "Diffuse axonal injury",
          "reason": "Usually follows trauma and shows shear-related lesions."
        },
        {
          "option": "Normal choroid plexus enhancement",
          "reason": "Does not explain multiple parenchymal nodules."
        }
      ],
      "ruleOut": [
        "Single pituitary macroadenoma: Would be centered on the sella.",
        "Diffuse axonal injury: Usually follows trauma and shows shear-related lesions.",
        "Normal choroid plexus enhancement: Does not explain multiple parenchymal nodules."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0197",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900192",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain and CNS imaging",
    "chapter": "Ventricular obstruction",
    "level": "Moderate",
    "prompt": "The lesion is at the anterior third ventricle. Which CSF pathway may be directly obstructed by this colloid cyst?",
    "options": [
      "Central canal of the spinal cord",
      "Cerebral aqueduct",
      "Foramen of Magendie",
      "Foramen of Monro"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Kolloidzyste_25jw_-_CT_axial_MRT_coronar_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kolloidzyste_25jw_-_CT_axial_MRT_coronar_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Kolloidzyste 25jw - CT axial MRT coronar - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Kolloidzyste_25jw_-_CT_axial_MRT_coronar_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A colloid cyst near the foramina of Monro can obstruct lateral ventricular drainage.",
      "details": [
        "Colloid cyst CT density and MRI signal vary with contents.",
        "Acute obstructive hydrocephalus is a potentially life-threatening complication."
      ],
      "whyOthers": [
        {
          "option": "Cerebral aqueduct",
          "reason": "Lies more posteriorly between third and fourth ventricles."
        },
        {
          "option": "Foramen of Magendie",
          "reason": "An outlet of the fourth ventricle."
        },
        {
          "option": "Central canal of the spinal cord",
          "reason": "Not adjacent to the anterior third ventricle."
        }
      ],
      "ruleOut": [
        "Cerebral aqueduct: Lies more posteriorly between third and fourth ventricles.",
        "Foramen of Magendie: An outlet of the fourth ventricle.",
        "Central canal of the spinal cord: Not adjacent to the anterior third ventricle."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0198",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900193",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Plasma cell disorders",
    "level": "Moderate",
    "prompt": "The forearm radiograph shows multiple sharply defined lucent defects. Which systemic disorder classically gives this pattern?",
    "options": [
      "Multiple myeloma",
      "Osteopetrosis",
      "Fluorosis",
      "Osteopoikilosis"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/99/Plasmozytom_multiple_Osteolysen_Unterarm.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Plasmozytom_multiple_Osteolysen_Unterarm.png",
      "alt": "Medical reference image",
      "filename": "Plasmozytom multiple Osteolysen Unterarm.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/99/Plasmozytom_multiple_Osteolysen_Unterarm.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Myeloma can produce punched-out osteolytic defects without a substantial sclerotic rim.",
      "details": [
        "Low-dose whole-body CT can detect lesions missed on plain films.",
        "Marrow assessment and monoclonal protein studies are necessary for diagnostic classification."
      ],
      "whyOthers": [
        {
          "option": "Osteopetrosis",
          "reason": "Produces increased bone density."
        },
        {
          "option": "Osteopoikilosis",
          "reason": "Produces multiple sclerotic bone islands."
        },
        {
          "option": "Fluorosis",
          "reason": "Typically produces osteosclerosis and ligament calcification."
        }
      ],
      "ruleOut": [
        "Osteopetrosis: Produces increased bone density.",
        "Osteopoikilosis: Produces multiple sclerotic bone islands.",
        "Fluorosis: Typically produces osteosclerosis and ligament calcification."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0199",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900194",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Hepatobiliary imaging",
    "subtopic": "Liver and biliary imaging",
    "chapter": "Tumor enhancement",
    "level": "Moderate",
    "prompt": "In the multiphasic CT of cholangiocarcinoma, what tissue characteristic explains progressive enhancement that may become more conspicuous on later phases?",
    "options": [
      "Pure macroscopic fat",
      "Uncomplicated bile",
      "Air-filled tumor cavities",
      "Fibrous desmoplastic stroma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/07/Arterial_and_portal_venous_phase_CT_of_cholangiocarcinoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Arterial_and_portal_venous_phase_CT_of_cholangiocarcinoma.jpg",
      "alt": "Medical reference image",
      "filename": "Arterial and portal venous phase CT of cholangiocarcinoma.jpg",
      "author": "Kristie Guite, Louis Hinshaw and Fred Lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/07/Arterial_and_portal_venous_phase_CT_of_cholangiocarcinoma.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Fibrous stroma can retain extracellular contrast and produce progressive enhancement.",
      "details": [
        "Intrahepatic cholangiocarcinoma may cause capsular retraction or peripheral ductal dilation.",
        "Delayed phase imaging can help characterize fibrotic hepatic masses."
      ],
      "whyOthers": [
        {
          "option": "Pure macroscopic fat",
          "reason": "Would be low attenuation without this enhancement pattern."
        },
        {
          "option": "Uncomplicated bile",
          "reason": "Does not enhance like solid tumor stroma."
        },
        {
          "option": "Air-filled tumor cavities",
          "reason": "Remain gas attenuation."
        }
      ],
      "ruleOut": [
        "Pure macroscopic fat: Would be low attenuation without this enhancement pattern.",
        "Uncomplicated bile: Does not enhance like solid tumor stroma.",
        "Air-filled tumor cavities: Remain gas attenuation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0200",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900195",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Uterine calcification",
    "level": "Moderate",
    "prompt": "Which benign pelvic lesion is suggested by the coarse, popcorn-like calcification on this radiograph?",
    "options": [
      "Normal sacral cortex",
      "Ureteric calculus",
      "Pelvic phlebolith",
      "Calcified leiomyoma"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/65/Calcified_uterine_fibroid%2C_2.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Calcified_uterine_fibroid%2C_2.jpg",
      "alt": "Medical reference image",
      "filename": "Calcified uterine fibroid, 2.jpg",
      "author": "Jmarchn",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/65/Calcified_uterine_fibroid%2C_2.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A degenerating fibroid can develop coarse dystrophic calcification.",
      "details": [
        "Calcification may be prominent after loss of blood supply or postmenopausal involution.",
        "Ultrasound can confirm the uterine origin if localization is uncertain."
      ],
      "whyOthers": [
        {
          "option": "Ureteric calculus",
          "reason": "Usually a smaller focal opacity along the ureter."
        },
        {
          "option": "Pelvic phlebolith",
          "reason": "Typically small and round, sometimes centrally lucent."
        },
        {
          "option": "Normal sacral cortex",
          "reason": "Would be continuous with the sacral bone."
        }
      ],
      "ruleOut": [
        "Ureteric calculus: Usually a smaller focal opacity along the ureter.",
        "Pelvic phlebolith: Typically small and round, sometimes centrally lucent.",
        "Normal sacral cortex: Would be continuous with the sacral bone."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0201",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900196",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Appendicitis complication",
    "level": "Moderate",
    "prompt": "Which complication of appendicitis is represented by the organized periappendiceal collection on coronal CT?",
    "options": [
      "Periappendiceal abscess",
      "Uncomplicated mucosal inflammation",
      "Intestinal malrotation",
      "Isolated renal cyst"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/63/Perityphlitischer_Abszess_in_der_CT_-_cor.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Perityphlitischer_Abszess_in_der_CT_-_cor.jpg",
      "alt": "Medical reference image",
      "filename": "Perityphlitischer Abszess in der CT - cor.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/63/Perityphlitischer_Abszess_in_der_CT_-_cor.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A loculated inflammatory collection adjacent to the appendix suggests abscess formation.",
      "details": [
        "Extraluminal gas or an appendicolith may accompany perforation.",
        "Treatment may involve antibiotics, drainage or surgery depending on clinical circumstances."
      ],
      "whyOthers": [
        {
          "option": "Uncomplicated mucosal inflammation",
          "reason": "Does not form an organized collection."
        },
        {
          "option": "Intestinal malrotation",
          "reason": "An anatomic rotational abnormality."
        },
        {
          "option": "Isolated renal cyst",
          "reason": "Would arise from the kidney rather than the periappendiceal region."
        }
      ],
      "ruleOut": [
        "Uncomplicated mucosal inflammation: Does not form an organized collection.",
        "Intestinal malrotation: An anatomic rotational abnormality.",
        "Isolated renal cyst: Would arise from the kidney rather than the periappendiceal region."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0202",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900197",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Pulmonary mass",
    "level": "Moderate",
    "prompt": "The dominant right upper lung opacity measures more than 3 cm. What is the correct radiologic term?",
    "options": [
      "Solitary pulmonary nodule",
      "Pulmonary micronodule",
      "Pleural line",
      "Pulmonary mass"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Adenokarzinom_der_Lunge_im_Roentgenbild_63M_-_CR_pa_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Adenokarzinom_der_Lunge_im_Roentgenbild_63M_-_CR_pa_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Adenokarzinom der Lunge im Roentgenbild 63M - CR pa - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5f/Adenokarzinom_der_Lunge_im_Roentgenbild_63M_-_CR_pa_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A focal pulmonary lesion exceeding 3 cm is termed a mass.",
      "details": [
        "Large lesions warrant evaluation for malignancy, although benign causes exist.",
        "CT characterizes local invasion and nodal disease; tissue establishes histology."
      ],
      "whyOthers": [
        {
          "option": "Pulmonary micronodule",
          "reason": "Usually only a few millimeters."
        },
        {
          "option": "Solitary pulmonary nodule",
          "reason": "By definition no more than 3 cm."
        },
        {
          "option": "Pleural line",
          "reason": "A thin line rather than a large rounded opacity."
        }
      ],
      "ruleOut": [
        "Pulmonary micronodule: Usually only a few millimeters.",
        "Solitary pulmonary nodule: By definition no more than 3 cm.",
        "Pleural line: A thin line rather than a large rounded opacity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0203",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900198",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric gastrointestinal imaging",
    "subtopic": "Pediatric abdominal imaging",
    "chapter": "Congenital obstruction",
    "level": "Moderate",
    "prompt": "In this neonatal abdominal ultrasound of duodenal atresia, what does proximal fluid-filled bowel dilation represent?",
    "options": [
      "Primary colonic motility failure",
      "Isolated bladder outlet obstruction",
      "Obstruction at the proximal small bowel",
      "Normal empty stomach"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2e/DuodAtr_US.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:DuodAtr_US.png",
      "alt": "Medical reference image",
      "filename": "DuodAtr US.png",
      "author": "Kinderradiologie Olgahospital Klinikum Stuttgart (User:Zieger M)",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2e/DuodAtr_US.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Duodenal obstruction leads to fluid accumulation in the stomach and proximal duodenum.",
      "details": [
        "A plain radiograph may demonstrate the double-bubble appearance.",
        "Associated congenital cardiac and chromosomal abnormalities should be considered."
      ],
      "whyOthers": [
        {
          "option": "Primary colonic motility failure",
          "reason": "Does not explain the proximal duodenal pattern."
        },
        {
          "option": "Isolated bladder outlet obstruction",
          "reason": "Would primarily distend the urinary tract."
        },
        {
          "option": "Normal empty stomach",
          "reason": "The image demonstrates distended fluid-filled structures."
        }
      ],
      "ruleOut": [
        "Primary colonic motility failure: Does not explain the proximal duodenal pattern.",
        "Isolated bladder outlet obstruction: Would primarily distend the urinary tract.",
        "Normal empty stomach: The image demonstrates distended fluid-filled structures."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0204",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900199",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Obstetric imaging",
    "subtopic": "Obstetric ultrasound and maternal imaging",
    "chapter": "Postpartum hemorrhage",
    "level": "Moderate",
    "prompt": "Which therapeutic device is inflated within the uterine cavity on this postpartum CT?",
    "options": [
      "Ureteric stent",
      "Intrauterine tamponade balloon",
      "Copper intrauterine contraceptive device",
      "Vaginal pessary"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/74/Bakri-Ballon_bei_peripartaler_Nachblutung_im_Cavum_uteri_35W_-_CT_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bakri-Ballon_bei_peripartaler_Nachblutung_im_Cavum_uteri_35W_-_CT_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Bakri-Ballon bei peripartaler Nachblutung im Cavum uteri 35W - CT KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/74/Bakri-Ballon_bei_peripartaler_Nachblutung_im_Cavum_uteri_35W_-_CT_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A Bakri-type balloon applies tamponade pressure to control uterine bleeding.",
      "details": [
        "It is a uterus-preserving intervention used in selected postpartum hemorrhage cases.",
        "Ongoing hemorrhage despite tamponade requires escalation of care."
      ],
      "whyOthers": [
        {
          "option": "Copper intrauterine contraceptive device",
          "reason": "A small solid T-shaped device, not a large balloon."
        },
        {
          "option": "Ureteric stent",
          "reason": "Would follow the ureter."
        },
        {
          "option": "Vaginal pessary",
          "reason": "Would lie in the vagina, not fill the uterine cavity."
        }
      ],
      "ruleOut": [
        "Copper intrauterine contraceptive device: A small solid T-shaped device, not a large balloon.",
        "Ureteric stent: Would follow the ureter.",
        "Vaginal pessary: Would lie in the vagina, not fill the uterine cavity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0205",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900200",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pancreatic imaging",
    "subtopic": "Pancreatic imaging",
    "chapter": "Local tumor staging",
    "level": "Moderate",
    "prompt": "The CT demonstrates pancreatic carcinoma involving the region of the celiac axis. Which finding is important in assessing technical resectability?",
    "options": [
      "Size of the urinary bladder",
      "Presence of a normal appendix",
      "Incidental simple renal cyst",
      "Extent of arterial encasement"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Pankreas-Ca_im_CT_-_Coeliacusblockade.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pankreas-Ca_im_CT_-_Coeliacusblockade.png",
      "alt": "Medical reference image",
      "filename": "Pankreas-Ca im CT - Coeliacusblockade.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6e/Pankreas-Ca_im_CT_-_Coeliacusblockade.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The relationship of tumor to major arteries is a key determinant of resectability.",
      "details": [
        "Pancreas-protocol multiphasic CT maps the celiac axis, SMA and portomesenteric veins.",
        "Distant metastases also affect surgical eligibility."
      ],
      "whyOthers": [
        {
          "option": "Presence of a normal appendix",
          "reason": "Not relevant to pancreatic tumor staging."
        },
        {
          "option": "Size of the urinary bladder",
          "reason": "Does not define vascular involvement."
        },
        {
          "option": "Incidental simple renal cyst",
          "reason": "Does not determine pancreatic resectability."
        }
      ],
      "ruleOut": [
        "Presence of a normal appendix: Not relevant to pancreatic tumor staging.",
        "Size of the urinary bladder: Does not define vascular involvement.",
        "Incidental simple renal cyst: Does not determine pancreatic resectability."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0206",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900201",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain and CNS imaging",
    "chapter": "Vascular malformations",
    "level": "Moderate",
    "prompt": "The imaging of a cavernous malformation also shows an associated branching draining venous structure. What is this associated anomaly?",
    "options": [
      "Subdural empyema",
      "Developmental venous anomaly",
      "Carotid dissection",
      "Saccular arterial aneurysm"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/95/Kavernom_und_DVA_30W_-_MR_und_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kavernom_und_DVA_30W_-_MR_und_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Kavernom und DVA 30W - MR und CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/95/Kavernom_und_DVA_30W_-_MR_und_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Developmental venous anomalies consist of medullary veins converging on a collecting vein.",
      "details": [
        "They can coexist with cavernous malformations.",
        "Preserving the draining vein is important because it may drain normal brain tissue."
      ],
      "whyOthers": [
        {
          "option": "Saccular arterial aneurysm",
          "reason": "An arterial outpouching rather than converging veins."
        },
        {
          "option": "Carotid dissection",
          "reason": "Involves an arterial wall flap."
        },
        {
          "option": "Subdural empyema",
          "reason": "A purulent extra-axial collection."
        }
      ],
      "ruleOut": [
        "Saccular arterial aneurysm: An arterial outpouching rather than converging veins.",
        "Carotid dissection: Involves an arterial wall flap.",
        "Subdural empyema: A purulent extra-axial collection."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0207",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900202",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain and CNS imaging",
    "chapter": "Dural venous sinuses",
    "level": "Moderate",
    "prompt": "The MRI demonstrates thrombosis of a lateral dural venous sinus along the posterior cranial fossa. Which sinus is affected on the illustrated right side?",
    "options": [
      "Superior sagittal sinus",
      "Right transverse sinus",
      "Cavernous sinus",
      "Straight sinus"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/Sinusthrombose_rechts_Sinus_transversalis_76W_-_MR_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sinusthrombose_rechts_Sinus_transversalis_76W_-_MR_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Sinusthrombose rechts Sinus transversalis 76W - MR - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/02/Sinusthrombose_rechts_Sinus_transversalis_76W_-_MR_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The transverse sinus courses laterally along the attached tentorial margin.",
      "details": [
        "MR venography or CT venography can demonstrate absent or impaired venous filling.",
        "Venous thrombosis can cause edema or hemorrhagic infarction outside arterial territories."
      ],
      "whyOthers": [
        {
          "option": "Superior sagittal sinus",
          "reason": "Runs near the midline along the vertex."
        },
        {
          "option": "Straight sinus",
          "reason": "Lies in the midline at the falx-tentorium junction."
        },
        {
          "option": "Cavernous sinus",
          "reason": "Lies lateral to the sella."
        }
      ],
      "ruleOut": [
        "Superior sagittal sinus: Runs near the midline along the vertex.",
        "Straight sinus: Lies in the midline at the falx-tentorium junction.",
        "Cavernous sinus: Lies lateral to the sella."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0208",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900203",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Urinary and scrotal imaging",
    "chapter": "Renal mass enhancement",
    "level": "Moderate",
    "prompt": "Which characteristic on these multiphasic renal CT images distinguishes the depicted solid mass from a simple renal cyst?",
    "options": [
      "A thin nonenhancing wall alone",
      "Homogeneous water attenuation without enhancement",
      "Absence of any solid component",
      "Enhancing solid tissue"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Corticomedullary_phase_CT_in_axial_and_coronal_plane%2C_and_parenchymal_phase%2C_of_renal_cell_carcinoma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Corticomedullary_phase_CT_in_axial_and_coronal_plane%2C_and_parenchymal_phase%2C_of_renal_cell_carcinoma.jpg",
      "alt": "Medical reference image",
      "filename": "Corticomedullary phase CT in axial and coronal plane, and parenchymal phase, of renal cell carcinoma.jpg",
      "author": "Kristie Guite, Louis Hinshaw and Fred Lee",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Corticomedullary_phase_CT_in_axial_and_coronal_plane%2C_and_parenchymal_phase%2C_of_renal_cell_carcinoma.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Enhancement demonstrates vascularized tissue within a renal lesion.",
      "details": [
        "Multiphasic CT helps assess renal vein invasion and regional extent.",
        "An enhancing mass may be malignant but imaging alone cannot establish every renal histologic subtype."
      ],
      "whyOthers": [
        {
          "option": "Homogeneous water attenuation without enhancement",
          "reason": "Supports a simple cyst instead."
        },
        {
          "option": "A thin nonenhancing wall alone",
          "reason": "Compatible with a simple cyst."
        },
        {
          "option": "Absence of any solid component",
          "reason": "Does not describe an enhancing renal mass."
        }
      ],
      "ruleOut": [
        "Homogeneous water attenuation without enhancement: Supports a simple cyst instead.",
        "A thin nonenhancing wall alone: Compatible with a simple cyst.",
        "Absence of any solid component: Does not describe an enhancing renal mass."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0209",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900204",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Secondary pneumothorax",
    "level": "Moderate",
    "prompt": "The radiograph and CT show pleural air with adjacent paraseptal emphysema. Which structural abnormality predisposes to this presentation?",
    "options": [
      "Calcified hilar nodes",
      "Central bronchial mucus alone",
      "Subpleural bullae or blebs",
      "Isolated cardiomegaly"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Spontanpneumothorax_rechts_bei_ausgepraegtem_paraseptalem_Emphysem_41M_-_CR_und_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Spontanpneumothorax_rechts_bei_ausgepraegtem_paraseptalem_Emphysem_41M_-_CR_und_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Spontanpneumothorax rechts bei ausgepraegtem paraseptalem Emphysem 41M - CR und CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Spontanpneumothorax_rechts_bei_ausgepraegtem_paraseptalem_Emphysem_41M_-_CR_und_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Rupture of a subpleural air-containing lesion can allow air into the pleural space.",
      "details": [
        "CT helps distinguish a large bulla from pneumothorax when the radiograph is equivocal.",
        "Secondary spontaneous pneumothorax may be poorly tolerated in patients with limited lung reserve."
      ],
      "whyOthers": [
        {
          "option": "Central bronchial mucus alone",
          "reason": "Does not directly create a pleural communication."
        },
        {
          "option": "Calcified hilar nodes",
          "reason": "Do not ordinarily rupture into the pleural space."
        },
        {
          "option": "Isolated cardiomegaly",
          "reason": "Does not explain the emphysematous predisposition."
        }
      ],
      "ruleOut": [
        "Central bronchial mucus alone: Does not directly create a pleural communication.",
        "Calcified hilar nodes: Do not ordinarily rupture into the pleural space.",
        "Isolated cardiomegaly: Does not explain the emphysematous predisposition."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0210",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900205",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Urinary and scrotal imaging",
    "chapter": "Renal angiomyolipomas",
    "level": "Moderate",
    "prompt": "The coronal CT demonstrates multiple bilateral fat-containing renal masses. Which inherited syndrome is classically associated with this pattern?",
    "options": [
      "Marfan syndrome",
      "Tuberous sclerosis complex",
      "Turner syndrome",
      "Neurofibromatosis type 2"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Angiomyolipome_TubSklerose_cor.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angiomyolipome_TubSklerose_cor.jpg",
      "alt": "Medical reference image",
      "filename": "Angiomyolipome TubSklerose cor.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Angiomyolipome_TubSklerose_cor.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Multiple bilateral renal angiomyolipomas suggest tuberous sclerosis complex.",
      "details": [
        "Angiomyolipomas contain variable proportions of vessels, smooth muscle and fat.",
        "Hemorrhage risk depends in part on lesion vascularity and aneurysm size."
      ],
      "whyOthers": [
        {
          "option": "Marfan syndrome",
          "reason": "Predominantly affects connective tissue and the aorta."
        },
        {
          "option": "Neurofibromatosis type 2",
          "reason": "Classically associated with vestibular schwannomas."
        },
        {
          "option": "Turner syndrome",
          "reason": "May have horseshoe kidney but not this characteristic tumor pattern."
        }
      ],
      "ruleOut": [
        "Marfan syndrome: Predominantly affects connective tissue and the aorta.",
        "Neurofibromatosis type 2: Classically associated with vestibular schwannomas.",
        "Turner syndrome: May have horseshoe kidney but not this characteristic tumor pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0211",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900206",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Paget disease",
    "level": "Moderate",
    "prompt": "The radiograph and bone scintigraphy demonstrate abnormal remodeling of the femur. What does increased tracer accumulation represent?",
    "options": [
      "Direct labeling of malignant plasma cells",
      "Increased local bone turnover",
      "Absence of osteoblastic activity",
      "Measurement of marrow fat alone"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/21/Morbus_Paget_Femur_84jm_-_Roe_2_Ebenen_und_Skelett-Szintigraphie_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Morbus_Paget_Femur_84jm_-_Roe_2_Ebenen_und_Skelett-Szintigraphie_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Morbus Paget Femur 84jm - Roe 2 Ebenen und Skelett-Szintigraphie - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/21/Morbus_Paget_Femur_84jm_-_Roe_2_Ebenen_und_Skelett-Szintigraphie_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Bone-seeking tracers accumulate at sites of active mineralization and remodeling.",
      "details": [
        "Paget disease can produce bone expansion, cortical thickening and coarse trabeculae.",
        "Scintigraphy helps assess the extent of metabolically active disease."
      ],
      "whyOthers": [
        {
          "option": "Direct labeling of malignant plasma cells",
          "reason": "Bone tracers do not specifically bind these cells."
        },
        {
          "option": "Absence of osteoblastic activity",
          "reason": "Would not explain increased uptake."
        },
        {
          "option": "Measurement of marrow fat alone",
          "reason": "Not the mechanism of bone scintigraphy."
        }
      ],
      "ruleOut": [
        "Direct labeling of malignant plasma cells: Bone tracers do not specifically bind these cells.",
        "Absence of osteoblastic activity: Would not explain increased uptake.",
        "Measurement of marrow fat alone: Not the mechanism of bone scintigraphy."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0212",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900207",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Ultrasound terminology",
    "level": "Moderate",
    "prompt": "The displayed breast lesion is recorded as a two-dimensional grayscale sonogram. Which physical property is represented by the relative brightness of the tissue?",
    "options": [
      "FDG uptake",
      "Amplitude of returning ultrasound echoes",
      "Magnetic susceptibility alone",
      "X-ray attenuation"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/42/Breast_ultrasound_110302093640_0942031.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Breast_ultrasound_110302093640_0942031.jpg",
      "alt": "Medical reference image",
      "filename": "Breast ultrasound 110302093640 0942031.jpg",
      "author": "Nevit Dilmen",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/42/Breast_ultrasound_110302093640_0942031.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "B-mode brightness represents the amplitude of detected ultrasound echoes after signal processing.",
      "details": [
        "Ultrasound can distinguish cystic from solid lesions and guide sampling.",
        "Doppler and elastography may provide complementary information."
      ],
      "whyOthers": [
        {
          "option": "X-ray attenuation",
          "reason": "This is the basis of projection radiography and CT."
        },
        {
          "option": "FDG uptake",
          "reason": "PET depicts radiotracer distribution."
        },
        {
          "option": "Magnetic susceptibility alone",
          "reason": "This is an MRI contrast mechanism."
        }
      ],
      "ruleOut": [
        "X-ray attenuation: This is the basis of projection radiography and CT.",
        "FDG uptake: PET depicts radiotracer distribution.",
        "Magnetic susceptibility alone: This is an MRI contrast mechanism."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0213",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900208",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Obstetric imaging",
    "subtopic": "Obstetric ultrasound and maternal imaging",
    "chapter": "Mullerian anomalies",
    "level": "Moderate",
    "prompt": "This ultrasound shows a pregnancy within one horn of a bicornuate uterus. Which imaging feature distinguishes a bicornuate from a septate uterus?",
    "options": [
      "Deep external fundal cleft",
      "Isolated cervical polyp",
      "Single smooth external fundus with an internal septum",
      "Absent uterine cavity"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Bicornuate_uterus_with_pregnancy.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bicornuate_uterus_with_pregnancy.jpg",
      "alt": "Medical reference image",
      "filename": "Bicornuate uterus with pregnancy.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2d/Bicornuate_uterus_with_pregnancy.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A bicornuate uterus has a fusion defect producing an external fundal indentation.",
      "details": [
        "Three-dimensional ultrasound or MRI can demonstrate both internal and external uterine contours.",
        "This distinction matters because management and reproductive implications differ."
      ],
      "whyOthers": [
        {
          "option": "Single smooth external fundus with an internal septum",
          "reason": "Favors septate uterus."
        },
        {
          "option": "Absent uterine cavity",
          "reason": "Not compatible with the depicted gestation."
        },
        {
          "option": "Isolated cervical polyp",
          "reason": "Does not define fundal contour."
        }
      ],
      "ruleOut": [
        "Single smooth external fundus with an internal septum: Favors septate uterus.",
        "Absent uterine cavity: Not compatible with the depicted gestation.",
        "Isolated cervical polyp: Does not define fundal contour."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0214",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900209",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Obstetric imaging",
    "subtopic": "Obstetric ultrasound and maternal imaging",
    "chapter": "Gestational trophoblastic disease",
    "level": "Moderate",
    "prompt": "Which process accounts for the multiple small cystic spaces within the abnormal intrauterine tissue in this ultrasound?",
    "options": [
      "Maternal ovarian follicles",
      "Normal amniotic fluid alone",
      "Calcified fibroid",
      "Hydropic chorionic villi"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Molar_pregnancy_0001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Molar_pregnancy_0001.jpg",
      "alt": "Medical reference image",
      "filename": "Molar pregnancy 0001.jpg",
      "author": "Mme Mim",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Molar_pregnancy_0001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Hydropic villous swelling creates the heterogeneous multicystic appearance of molar pregnancy.",
      "details": [
        "Complete and partial moles may have different sonographic findings.",
        "Serial hCG follow-up after evacuation helps detect persistent trophoblastic disease."
      ],
      "whyOthers": [
        {
          "option": "Normal amniotic fluid alone",
          "reason": "Does not create numerous cystic spaces in trophoblastic tissue."
        },
        {
          "option": "Calcified fibroid",
          "reason": "Produces solid shadowing rather than the typical cystic trophoblastic pattern."
        },
        {
          "option": "Maternal ovarian follicles",
          "reason": "Are outside the uterine cavity."
        }
      ],
      "ruleOut": [
        "Normal amniotic fluid alone: Does not create numerous cystic spaces in trophoblastic tissue.",
        "Calcified fibroid: Produces solid shadowing rather than the typical cystic trophoblastic pattern.",
        "Maternal ovarian follicles: Are outside the uterine cavity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0215",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900210",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Adnexal torsion",
    "level": "Moderate",
    "prompt": "The CT shows a markedly enlarged hemorrhagic ovary containing a tumor. Which acute complication should be suspected in a patient with sudden severe pelvic pain?",
    "options": [
      "Isolated cystitis",
      "Adnexal torsion",
      "Cervical stenosis",
      "Uncomplicated adenomyosis"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Torquiertes_eingeblutetes_Ovar_bei_Krukenbergtumor_53W_-_CT_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Torquiertes_eingeblutetes_Ovar_bei_Krukenbergtumor_53W_-_CT_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Torquiertes eingeblutetes Ovar bei Krukenbergtumor 53W - CT KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/3c/Torquiertes_eingeblutetes_Ovar_bei_Krukenbergtumor_53W_-_CT_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Torsion compromises venous and lymphatic drainage and can progress to hemorrhagic infarction.",
      "details": [
        "An ovarian mass increases the risk of torsion.",
        "Preserved Doppler arterial flow does not reliably exclude torsion."
      ],
      "whyOthers": [
        {
          "option": "Uncomplicated adenomyosis",
          "reason": "Involves the uterine myometrium."
        },
        {
          "option": "Cervical stenosis",
          "reason": "Does not explain the hemorrhagic ovarian enlargement."
        },
        {
          "option": "Isolated cystitis",
          "reason": "Does not produce this adnexal imaging pattern."
        }
      ],
      "ruleOut": [
        "Uncomplicated adenomyosis: Involves the uterine myometrium.",
        "Cervical stenosis: Does not explain the hemorrhagic ovarian enlargement.",
        "Isolated cystitis: Does not produce this adnexal imaging pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0216",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900211",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Bronchiectasis",
    "level": "Moderate",
    "prompt": "What structural change accounts for the clustered cystic air spaces that follow bronchial pathways on this CT?",
    "options": [
      "Free pleural air",
      "Simple alveolar consolidation",
      "Irreversible bronchial dilation",
      "Isolated pulmonary arterial dilation"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/97/Bronchiektasen_67W_-_CR_pa_und_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bronchiektasen_67W_-_CR_pa_und_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Bronchiektasen 67W - CR pa und CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/97/Bronchiektasen_67W_-_CR_pa_und_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Cystic bronchiectasis represents severe dilatation of bronchi.",
      "details": [
        "Lack of normal airway tapering and bronchoarterial ratio increase are helpful CT signs.",
        "Chronic infection and impaired mucociliary clearance contribute to recurrent exacerbations."
      ],
      "whyOthers": [
        {
          "option": "Free pleural air",
          "reason": "Lies outside lung parenchyma."
        },
        {
          "option": "Isolated pulmonary arterial dilation",
          "reason": "Follows vascular rather than airway anatomy."
        },
        {
          "option": "Simple alveolar consolidation",
          "reason": "Fills air spaces with increased density."
        }
      ],
      "ruleOut": [
        "Free pleural air: Lies outside lung parenchyma.",
        "Isolated pulmonary arterial dilation: Follows vascular rather than airway anatomy.",
        "Simple alveolar consolidation: Fills air spaces with increased density."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0217",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900212",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Opportunistic infection",
    "level": "Moderate",
    "prompt": "In an immunocompromised patient with this diffuse pneumonitis, which CT distribution can support Pneumocystis jirovecii pneumonia?",
    "options": [
      "Isolated lobar collapse with fissural displacement",
      "Pure upper-lobe cavitation without ground glass",
      "Relative peripheral sparing of central ground-glass disease",
      "Only a single calcified pleural plaque"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/25/Pneumocystis_jiroveci_Pneumonie_53M_-_CR_und_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pneumocystis_jiroveci_Pneumonie_53M_-_CR_und_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Pneumocystis jiroveci Pneumonie 53M - CR und CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/25/Pneumocystis_jiroveci_Pneumonie_53M_-_CR_und_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Pneumocystis pneumonia commonly causes bilateral ground-glass opacity and may spare the immediate subpleural lung.",
      "details": [
        "Thin-walled pulmonary cysts can coexist and predispose to pneumothorax.",
        "Microbiological testing is required because ground-glass opacity is nonspecific."
      ],
      "whyOthers": [
        {
          "option": "Isolated lobar collapse with fissural displacement",
          "reason": "A volume-loss pattern."
        },
        {
          "option": "Only a single calcified pleural plaque",
          "reason": "Not a diffuse pneumonitis pattern."
        },
        {
          "option": "Pure upper-lobe cavitation without ground glass",
          "reason": "More characteristic of other infections such as post-primary tuberculosis."
        }
      ],
      "ruleOut": [
        "Isolated lobar collapse with fissural displacement: A volume-loss pattern.",
        "Only a single calcified pleural plaque: Not a diffuse pneumonitis pattern.",
        "Pure upper-lobe cavitation without ground glass: More characteristic of other infections such as post-primary tuberculosis."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0218",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900213",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Marrow infiltration",
    "level": "Moderate",
    "prompt": "What MRI signal change in this coronal T1 study suggests replacement of normal fatty marrow by myeloma infiltration?",
    "options": [
      "Uniform increase to subcutaneous fat signal",
      "Diffuse reduction in marrow T1 signal",
      "Isolated cortical signal void",
      "Only bright CSF in the thecal sac"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/81/Diffuse_Knochenmarkveraenderung_bei_multiplem_Myelom_60W_-_MR_T1_coronar_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Diffuse_Knochenmarkveraenderung_bei_multiplem_Myelom_60W_-_MR_T1_coronar_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Diffuse Knochenmarkveraenderung bei multiplem Myelom 60W - MR T1 coronar - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/81/Diffuse_Knochenmarkveraenderung_bei_multiplem_Myelom_60W_-_MR_T1_coronar_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Tumor infiltration reduces the T1 signal of normal fat-rich marrow.",
      "details": [
        "Diffuse marrow signal change is not specific and can also occur with red marrow reconversion.",
        "Whole-body MRI can detect marrow involvement before cortical destruction is visible."
      ],
      "whyOthers": [
        {
          "option": "Uniform increase to subcutaneous fat signal",
          "reason": "Would suggest preserved fatty marrow."
        },
        {
          "option": "Only bright CSF in the thecal sac",
          "reason": "Does not represent marrow replacement."
        },
        {
          "option": "Isolated cortical signal void",
          "reason": "Normal cortical bone is low signal."
        }
      ],
      "ruleOut": [
        "Uniform increase to subcutaneous fat signal: Would suggest preserved fatty marrow.",
        "Only bright CSF in the thecal sac: Does not represent marrow replacement.",
        "Isolated cortical signal void: Normal cortical bone is low signal."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0219",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900214",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Healing pathological fracture",
    "level": "Moderate",
    "prompt": "The proximal humeral film shows a residual central lucency with a healed fracture. What follow-up concern persists despite fracture healing?",
    "options": [
      "Automatic closure of every growth plate",
      "Refracture through residual weakened bone",
      "New congenital hip dysplasia",
      "Mandatory conversion to osteosarcoma"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Juvenile_Knochenzyste_proximaler_Humerus_mit_ausgeheilter_pathologischer_Fraktur_12M_-_CR_ap_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Juvenile_Knochenzyste_proximaler_Humerus_mit_ausgeheilter_pathologischer_Fraktur_12M_-_CR_ap_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Juvenile Knochenzyste proximaler Humerus mit ausgeheilter pathologischer Fraktur 12M - CR ap - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2c/Juvenile_Knochenzyste_proximaler_Humerus_mit_ausgeheilter_pathologischer_Fraktur_12M_-_CR_ap_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Residual bone cysts may continue to weaken the cortex after a pathological fracture heals.",
      "details": [
        "Serial imaging can assess cortical restoration and lesion persistence.",
        "Management depends on symptoms, size, site and risk of further fracture."
      ],
      "whyOthers": [
        {
          "option": "Mandatory conversion to osteosarcoma",
          "reason": "Simple cysts do not predict inevitable malignancy."
        },
        {
          "option": "New congenital hip dysplasia",
          "reason": "Unrelated to the humeral lesion."
        },
        {
          "option": "Automatic closure of every growth plate",
          "reason": "Not a consequence of cyst healing."
        }
      ],
      "ruleOut": [
        "Mandatory conversion to osteosarcoma: Simple cysts do not predict inevitable malignancy.",
        "New congenital hip dysplasia: Unrelated to the humeral lesion.",
        "Automatic closure of every growth plate: Not a consequence of cyst healing."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0220",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900215",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Metastatic pattern",
    "level": "Moderate",
    "prompt": "In this pelvic film from a patient with breast cancer, which description best fits the abnormal bone density?",
    "options": [
      "Single joint-centered erosion",
      "Multifocal sclerotic lesions",
      "Normal open physes",
      "Uniform osteopenia only"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/84/Osteoblastische_Metastasen_bei_Mamma-Ca_Roe_Becken_003.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Osteoblastische_Metastasen_bei_Mamma-Ca_Roe_Becken_003.jpg",
      "alt": "Medical reference image",
      "filename": "Osteoblastische Metastasen bei Mamma-Ca Roe Becken 003.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/84/Osteoblastische_Metastasen_bei_Mamma-Ca_Roe_Becken_003.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Breast cancer metastases may be sclerotic, lytic or mixed.",
      "details": [
        "Increasing sclerosis can sometimes reflect healing after effective therapy rather than progression.",
        "Correlation with serial imaging and systemic disease status is important."
      ],
      "whyOthers": [
        {
          "option": "Uniform osteopenia only",
          "reason": "Does not account for patchy dense foci."
        },
        {
          "option": "Single joint-centered erosion",
          "reason": "Does not explain the multifocal distribution."
        },
        {
          "option": "Normal open physes",
          "reason": "Not the appearance of these adult pelvic lesions."
        }
      ],
      "ruleOut": [
        "Uniform osteopenia only: Does not account for patchy dense foci.",
        "Single joint-centered erosion: Does not explain the multifocal distribution.",
        "Normal open physes: Not the appearance of these adult pelvic lesions."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0221",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900216",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Hiatal hernia anatomy",
    "level": "Moderate",
    "prompt": "On this sagittal CT, which abdominal organ has migrated superiorly through the esophageal hiatus?",
    "options": [
      "Right kidney",
      "Spleen",
      "Gallbladder",
      "Stomach"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/11/08-02-Hiatushernie_CT_sagittal.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:08-02-Hiatushernie_CT_sagittal.png",
      "alt": "Medical reference image",
      "filename": "08-02-Hiatushernie CT sagittal.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/11/08-02-Hiatushernie_CT_sagittal.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The intrathoracic hollow viscus is stomach herniating through the esophageal hiatus.",
      "details": [
        "Sliding and paraesophageal hernias are distinguished by the location of the gastroesophageal junction.",
        "Large paraesophageal hernias may be complicated by obstruction or volvulus."
      ],
      "whyOthers": [
        {
          "option": "Spleen",
          "reason": "Not continuous with the distal esophageal lumen."
        },
        {
          "option": "Right kidney",
          "reason": "Retroperitoneal and not the depicted hollow viscus."
        },
        {
          "option": "Gallbladder",
          "reason": "Normally lies beneath the liver, not at the esophageal hiatus."
        }
      ],
      "ruleOut": [
        "Spleen: Not continuous with the distal esophageal lumen.",
        "Right kidney: Retroperitoneal and not the depicted hollow viscus.",
        "Gallbladder: Normally lies beneath the liver, not at the esophageal hiatus."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0222",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900217",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Genitourinary imaging",
    "subtopic": "Urinary and scrotal imaging",
    "chapter": "Echogenic renal mass",
    "level": "Moderate",
    "prompt": "The ultrasound depicts a highly echogenic renal cortical lesion in a patient with angiomyolipoma. Why is additional imaging sometimes necessary?",
    "options": [
      "Some small renal carcinomas are also echogenic",
      "Ultrasound cannot depict renal cortex",
      "All echogenic masses are simple cysts",
      "All renal carcinomas produce complete acoustic shadowing"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Angiomyolipom_der_Niere_Sonographie.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Angiomyolipom_der_Niere_Sonographie.jpg",
      "alt": "Medical reference image",
      "filename": "Angiomyolipom der Niere Sonographie.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/cf/Angiomyolipom_der_Niere_Sonographie.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Echogenicity is not specific for angiomyolipoma because renal cell carcinoma can also be echogenic.",
      "details": [
        "Macroscopic fat on CT or MRI supports conventional angiomyolipoma.",
        "Fat-poor lesions may need further characterization or specialist assessment."
      ],
      "whyOthers": [
        {
          "option": "All echogenic masses are simple cysts",
          "reason": "Simple cysts should be anechoic."
        },
        {
          "option": "All renal carcinomas produce complete acoustic shadowing",
          "reason": "Renal cancers have variable sonographic appearances."
        },
        {
          "option": "Ultrasound cannot depict renal cortex",
          "reason": "The cortex is routinely assessed sonographically."
        }
      ],
      "ruleOut": [
        "All echogenic masses are simple cysts: Simple cysts should be anechoic.",
        "All renal carcinomas produce complete acoustic shadowing: Renal cancers have variable sonographic appearances.",
        "Ultrasound cannot depict renal cortex: The cortex is routinely assessed sonographically."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0223",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900218",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Inguinal hernia",
    "level": "Moderate",
    "prompt": "What is the principal advantage of this T2-weighted MRI in assessing the groin hernia?",
    "options": [
      "Proving absence of strangulation from a single static image",
      "Direct measurement of serum lactate",
      "Measuring bone mineral density",
      "Demonstrating soft-tissue continuity and hernia contents"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/9/9d/T2_weighted_MRI_of_inguinal_hernia.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:T2_weighted_MRI_of_inguinal_hernia.jpg",
      "alt": "Medical reference image",
      "filename": "T2 weighted MRI of inguinal hernia.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/9/9d/T2_weighted_MRI_of_inguinal_hernia.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "MRI delineates the relationship of the hernia sac to adjacent muscles and viscera.",
      "details": [
        "Dynamic maneuvers can improve detection of occult hernias.",
        "Clinical signs of incarceration or strangulation require urgent assessment regardless of elective imaging."
      ],
      "whyOthers": [
        {
          "option": "Direct measurement of serum lactate",
          "reason": "Imaging does not measure serum biomarkers."
        },
        {
          "option": "Proving absence of strangulation from a single static image",
          "reason": "A single image cannot exclude ischemia."
        },
        {
          "option": "Measuring bone mineral density",
          "reason": "MRI is not standard densitometry."
        }
      ],
      "ruleOut": [
        "Direct measurement of serum lactate: Imaging does not measure serum biomarkers.",
        "Proving absence of strangulation from a single static image: A single image cannot exclude ischemia.",
        "Measuring bone mineral density: MRI is not standard densitometry."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0224",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900219",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Esophageal dilation",
    "level": "Moderate",
    "prompt": "The widened mediastinal air-containing structure on this chest radiograph in achalasia corresponds to which organ?",
    "options": [
      "Main pulmonary artery",
      "Thoracic aorta",
      "Dilated esophagus",
      "Left atrium"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/49/Achalasie_im_Thorax_pa_001.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Achalasie_im_Thorax_pa_001.png",
      "alt": "Medical reference image",
      "filename": "Achalasie im Thorax pa 001.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/49/Achalasie_im_Thorax_pa_001.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A markedly dilated esophagus may become visible as a mediastinal opacity or air-fluid level.",
      "details": [
        "A barium swallow can demonstrate distal tapering and delayed emptying.",
        "High-resolution manometry is used to confirm and subtype achalasia."
      ],
      "whyOthers": [
        {
          "option": "Left atrium",
          "reason": "A soft-tissue cardiac chamber, not an air-filled tubular structure."
        },
        {
          "option": "Thoracic aorta",
          "reason": "A vascular soft-tissue structure."
        },
        {
          "option": "Main pulmonary artery",
          "reason": "Does not contain intraluminal air under normal circumstances."
        }
      ],
      "ruleOut": [
        "Left atrium: A soft-tissue cardiac chamber, not an air-filled tubular structure.",
        "Thoracic aorta: A vascular soft-tissue structure.",
        "Main pulmonary artery: Does not contain intraluminal air under normal circumstances."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0225",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900220",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Complex cystic lesions",
    "level": "Moderate",
    "prompt": "The breast ultrasound demonstrates internal echoes in a hypoechoic lesion. Which observation would support a fluid collection rather than a uniformly solid lesion?",
    "options": [
      "Definite branching vascularity throughout the lesion",
      "Dense spiculated cortical bone",
      "Posterior acoustic enhancement",
      "Complete acoustic shadowing from a metal clip"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/77/Ultrasound_image_of_breast_110321112305_1126300.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ultrasound_image_of_breast_110321112305_1126300.jpg",
      "alt": "Medical reference image",
      "filename": "Ultrasound image of breast 110321112305 1126300.jpg",
      "author": "Nevit Dilmen",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/77/Ultrasound_image_of_breast_110321112305_1126300.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Fluid-rich lesions often transmit sound better than adjacent tissue, producing posterior enhancement.",
      "details": [
        "Internal echoes may result from debris, blood or pus.",
        "Posterior enhancement is not specific; Doppler, clinical context and sampling may be needed."
      ],
      "whyOthers": [
        {
          "option": "Definite branching vascularity throughout the lesion",
          "reason": "Favors vascular solid tissue."
        },
        {
          "option": "Dense spiculated cortical bone",
          "reason": "Not a breast lesion feature."
        },
        {
          "option": "Complete acoustic shadowing from a metal clip",
          "reason": "Does not establish fluid content."
        }
      ],
      "ruleOut": [
        "Definite branching vascularity throughout the lesion: Favors vascular solid tissue.",
        "Dense spiculated cortical bone: Not a breast lesion feature.",
        "Complete acoustic shadowing from a metal clip: Does not establish fluid content."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0226",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900221",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Ductography",
    "level": "Moderate",
    "prompt": "Which imaging finding on this ductographic study suggests an intraductal lesion causing nipple discharge?",
    "options": [
      "Filling defect within a contrast-opacified duct",
      "Diffuse pulmonary air bronchograms",
      "Uniform filling of all visualized ducts without defects",
      "Calcified axillary artery alone"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Full-field_digital_%28FFD%29-galactography_and_Digital_breast_tomosynthesis_%28DBT%29-galactography.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Full-field_digital_%28FFD%29-galactography_and_Digital_breast_tomosynthesis_%28DBT%29-galactography.png",
      "alt": "Medical reference image",
      "filename": "Full-field digital (FFD)-galactography and Digital breast tomosynthesis (DBT)-galactography.png",
      "author": "Marco Moschetta, Vincenzo De Ruvo, Angelica Drago, Nicoletta Troiano, Simona Paolicelli, Giuseppe Rubini, Amato Antonio Stabile Ianora and Michele Telegrafo",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Full-field_digital_%28FFD%29-galactography_and_Digital_breast_tomosynthesis_%28DBT%29-galactography.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "An intraductal filling defect can represent papilloma or another obstructing lesion.",
      "details": [
        "Ductography maps the involved duct but does not establish histology.",
        "Targeted ultrasound, MRI or tissue sampling may be used depending on the clinical scenario."
      ],
      "whyOthers": [
        {
          "option": "Diffuse pulmonary air bronchograms",
          "reason": "Unrelated to breast duct anatomy."
        },
        {
          "option": "Uniform filling of all visualized ducts without defects",
          "reason": "Does not demonstrate an intraductal obstruction."
        },
        {
          "option": "Calcified axillary artery alone",
          "reason": "An incidental vascular finding."
        }
      ],
      "ruleOut": [
        "Diffuse pulmonary air bronchograms: Unrelated to breast duct anatomy.",
        "Uniform filling of all visualized ducts without defects: Does not demonstrate an intraductal obstruction.",
        "Calcified axillary artery alone: An incidental vascular finding."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0227",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900222",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Elbow effusion",
    "level": "Moderate",
    "prompt": "What does a visible posterior elbow fat pad on this lateral radiograph imply after trauma?",
    "options": [
      "Definite tendon rupture alone",
      "Intra-articular effusion with possible occult fracture",
      "Isolated external skin hematoma",
      "Normal posterior fat pad position"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/89/AnteriorandPSailSign.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:AnteriorandPSailSign.png",
      "alt": "Medical reference image",
      "filename": "AnteriorandPSailSign.png",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/89/AnteriorandPSailSign.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Joint fluid displaces the posterior fat pad into a visible position.",
      "details": [
        "An occult radial head fracture is common in adults with this finding after trauma.",
        "In children, a supracondylar fracture must also be considered."
      ],
      "whyOthers": [
        {
          "option": "Normal posterior fat pad position",
          "reason": "Normally the posterior pad is hidden in the olecranon fossa."
        },
        {
          "option": "Isolated external skin hematoma",
          "reason": "Does not displace intra-articular fat pads."
        },
        {
          "option": "Definite tendon rupture alone",
          "reason": "Cannot be established from the fat pad sign."
        }
      ],
      "ruleOut": [
        "Normal posterior fat pad position: Normally the posterior pad is hidden in the olecranon fossa.",
        "Isolated external skin hematoma: Does not displace intra-articular fat pads.",
        "Definite tendon rupture alone: Cannot be established from the fat pad sign."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0228",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900223",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Pulmonary edema signs",
    "level": "Moderate",
    "prompt": "The circled region on this chest radiograph shows prominent pulmonary vessels and the arrow indicates basal fluid opacity. What hemodynamic process best explains both findings in heart failure?",
    "options": [
      "Isolated bronchial obstruction",
      "Low pleural pressure alone",
      "Elevated pulmonary venous hydrostatic pressure",
      "Decreased pulmonary capillary pressure"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Pulmonaryedema09.JPG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pulmonaryedema09.JPG",
      "alt": "Medical reference image",
      "filename": "Pulmonaryedema09.JPG",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f4/Pulmonaryedema09.JPG",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Raised venous pressure leads to pulmonary vascular congestion and transudation of fluid.",
      "details": [
        "Septal lines may occur before extensive alveolar flooding.",
        "Pleural effusions and cardiomegaly support a hydrostatic cause but are not obligatory."
      ],
      "whyOthers": [
        {
          "option": "Decreased pulmonary capillary pressure",
          "reason": "Would oppose fluid transudation."
        },
        {
          "option": "Isolated bronchial obstruction",
          "reason": "Does not explain vascular congestion and bilateral fluid."
        },
        {
          "option": "Low pleural pressure alone",
          "reason": "Does not explain the combined pattern."
        }
      ],
      "ruleOut": [
        "Decreased pulmonary capillary pressure: Would oppose fluid transudation.",
        "Isolated bronchial obstruction: Does not explain vascular congestion and bilateral fluid.",
        "Low pleural pressure alone: Does not explain the combined pattern."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0229",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900224",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Thoracic imaging",
    "subtopic": "Chest radiography and CT",
    "chapter": "Opaque hemithorax",
    "level": "Moderate",
    "prompt": "The left hemithorax is nearly opaque with residual apical aeration. Which additional sign favors a massive pleural effusion over complete lung collapse?",
    "options": [
      "Ipsilateral rib crowding alone",
      "Mediastinal displacement away from the opaque side",
      "Absent gastric bubble alone",
      "Mediastinal displacement toward the opaque side"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/46/Pleural_effusion_-_Left_lung_%287471755836%29.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Pleural_effusion_-_Left_lung_%287471755836%29.jpg",
      "alt": "Medical reference image",
      "filename": "Pleural effusion - Left lung (7471755836).jpg",
      "author": "Yale Rosen",
      "license": "CC BY-SA 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/46/Pleural_effusion_-_Left_lung_%287471755836%29.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A large pleural fluid volume can exert mass effect and push the mediastinum contralaterally.",
      "details": [
        "Complete collapse tends to pull the mediastinum toward the affected side.",
        "Ultrasound can confirm fluid and guide safe drainage when indicated."
      ],
      "whyOthers": [
        {
          "option": "Mediastinal displacement toward the opaque side",
          "reason": "Favors volume loss."
        },
        {
          "option": "Ipsilateral rib crowding alone",
          "reason": "Supports reduced hemithoracic volume."
        },
        {
          "option": "Absent gastric bubble alone",
          "reason": "Does not distinguish effusion from collapse."
        }
      ],
      "ruleOut": [
        "Mediastinal displacement toward the opaque side: Favors volume loss.",
        "Ipsilateral rib crowding alone: Supports reduced hemithoracic volume.",
        "Absent gastric bubble alone: Does not distinguish effusion from collapse."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0230",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900225",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pediatric gastrointestinal imaging",
    "subtopic": "Pediatric abdominal imaging",
    "chapter": "Intussusception",
    "level": "Moderate",
    "prompt": "The longitudinal ultrasound has a kidney-like appearance. What produces the echogenic central component of this pseudokidney sign?",
    "options": [
      "Calcified urinary stone",
      "Normal renal sinus in its usual retroperitoneal position",
      "Gas in a normal appendix",
      "Invaginated mesenteric fat within telescoped bowel"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/15/Ultrasound_of_pseudokidney_sign_in_intussusception.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ultrasound_of_pseudokidney_sign_in_intussusception.jpg",
      "alt": "Medical reference image",
      "filename": "Ultrasound of pseudokidney sign in intussusception.jpg",
      "author": "Cerevisae",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/15/Ultrasound_of_pseudokidney_sign_in_intussusception.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Telescoping bowel carries mesenteric fat into the receiving segment.",
      "details": [
        "Transverse scanning typically shows concentric rings.",
        "Enema reduction is often appropriate for stable children without perforation or peritonitis."
      ],
      "whyOthers": [
        {
          "option": "Normal renal sinus in its usual retroperitoneal position",
          "reason": "The structure is bowel rather than kidney."
        },
        {
          "option": "Calcified urinary stone",
          "reason": "Would usually show focal shadowing."
        },
        {
          "option": "Gas in a normal appendix",
          "reason": "Does not account for the bowel-within-bowel arrangement."
        }
      ],
      "ruleOut": [
        "Normal renal sinus in its usual retroperitoneal position: The structure is bowel rather than kidney.",
        "Calcified urinary stone: Would usually show focal shadowing.",
        "Gas in a normal appendix: Does not account for the bowel-within-bowel arrangement."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0231",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900226",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Neuroradiology",
    "subtopic": "Brain and CNS imaging",
    "chapter": "Mass effect",
    "level": "Moderate",
    "prompt": "Which dangerous secondary feature is visible in addition to the extra-axial hemorrhage on this axial CT?",
    "options": [
      "Symmetric normal ventricles",
      "Diffuse ex vacuo ventricular enlargement",
      "Midline shift with ventricular compression",
      "Isolated sinus mucosal thickening"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Subduralandherniation.PNG",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Subduralandherniation.PNG",
      "alt": "Medical reference image",
      "filename": "Subduralandherniation.PNG",
      "author": "James Heilman, MD",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5e/Subduralandherniation.PNG",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The hematoma produces displacement of midline structures and compression of the adjacent ventricle.",
      "details": [
        "Subfalcine or other herniation may occur with increasing mass effect.",
        "Urgent neurosurgical assessment depends on imaging and clinical status."
      ],
      "whyOthers": [
        {
          "option": "Symmetric normal ventricles",
          "reason": "The ventricles are displaced and compressed."
        },
        {
          "option": "Isolated sinus mucosal thickening",
          "reason": "Does not explain intracranial displacement."
        },
        {
          "option": "Diffuse ex vacuo ventricular enlargement",
          "reason": "Reflects volume loss rather than mass effect."
        }
      ],
      "ruleOut": [
        "Symmetric normal ventricles: The ventricles are displaced and compressed.",
        "Isolated sinus mucosal thickening: Does not explain intracranial displacement.",
        "Diffuse ex vacuo ventricular enlargement: Reflects volume loss rather than mass effect."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0232",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900227",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Hemorrhagic cyst",
    "level": "Moderate",
    "prompt": "The ovarian cyst shown is not completely anechoic. Which content best explains the internal low-level echoes in this hemorrhagic cyst?",
    "options": [
      "Compact cortical bone",
      "Blood products",
      "Air alone",
      "Pure simple serous fluid"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Hemorrhagic_ovarian_cyst_postpartum.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hemorrhagic_ovarian_cyst_postpartum.jpg",
      "alt": "Medical reference image",
      "filename": "Hemorrhagic ovarian cyst postpartum.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/8a/Hemorrhagic_ovarian_cyst_postpartum.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Hemorrhage introduces erythrocytes, fibrin and clot into the cyst fluid.",
      "details": [
        "Retracting clot may mimic a solid nodule but typically lacks internal Doppler flow.",
        "Follow-up decisions depend on menopausal status, symptoms, size and morphology."
      ],
      "whyOthers": [
        {
          "option": "Pure simple serous fluid",
          "reason": "Normally anechoic under appropriate gain settings."
        },
        {
          "option": "Air alone",
          "reason": "Usually creates reverberation or dirty shadowing."
        },
        {
          "option": "Compact cortical bone",
          "reason": "Would be highly reflective with shadowing."
        }
      ],
      "ruleOut": [
        "Pure simple serous fluid: Normally anechoic under appropriate gain settings.",
        "Air alone: Usually creates reverberation or dirty shadowing.",
        "Compact cortical bone: Would be highly reflective with shadowing."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0233",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900228",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pelvic imaging",
    "subtopic": "Pelvic CT, MRI and ultrasound",
    "chapter": "Adnexal teratoma",
    "level": "Moderate",
    "prompt": "The arrow points to a layering low-attenuation component in the pelvic cystic mass. Which material most supports a mature cystic teratoma?",
    "options": [
      "Simple urine",
      "Macroscopic fat",
      "Iodinated contrast in a normal artery",
      "Compact bone alone"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Teratom_002-01.png",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Teratom_002-01.png",
      "alt": "Medical reference image",
      "filename": "Teratom 002-01.png",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Teratom_002-01.png",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Fat within a cystic adnexal mass strongly favors a mature cystic teratoma.",
      "details": [
        "Sebaceous material and calcified teeth may coexist.",
        "Ovarian torsion is an important complication of larger dermoid cysts."
      ],
      "whyOthers": [
        {
          "option": "Iodinated contrast in a normal artery",
          "reason": "Would have high attenuation."
        },
        {
          "option": "Compact bone alone",
          "reason": "Would appear markedly hyperattenuating rather than dark."
        },
        {
          "option": "Simple urine",
          "reason": "Does not characteristically form a fat-fluid interface."
        }
      ],
      "ruleOut": [
        "Iodinated contrast in a normal artery: Would have high attenuation.",
        "Compact bone alone: Would appear markedly hyperattenuating rather than dark.",
        "Simple urine: Does not characteristically form a fat-fluid interface."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0234",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900229",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Gastrointestinal imaging",
    "subtopic": "Abdominal and contrast imaging",
    "chapter": "Diverticulitis complications",
    "level": "Moderate",
    "prompt": "The CT demonstrates inflamed sigmoid diverticula with a localized adjacent collection. Which finding distinguishes complicated diverticulitis from uncomplicated mural inflammation?",
    "options": [
      "Mild isolated mural thickening",
      "Pericolic abscess",
      "Normal pericolic fat",
      "Diverticula without inflammatory change"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Sigmadivertikulitis_1b_61M_-_CT_axial_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sigmadivertikulitis_1b_61M_-_CT_axial_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Sigmadivertikulitis 1b 61M - CT axial KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Sigmadivertikulitis_1b_61M_-_CT_axial_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A pericolic abscess represents localized infection beyond the colonic wall.",
      "details": [
        "CT evaluates the size and accessibility of an abscess for possible drainage.",
        "Free perforation and generalized peritonitis represent more severe complications."
      ],
      "whyOthers": [
        {
          "option": "Mild isolated mural thickening",
          "reason": "May occur in uncomplicated disease."
        },
        {
          "option": "Diverticula without inflammatory change",
          "reason": "Represents diverticulosis."
        },
        {
          "option": "Normal pericolic fat",
          "reason": "Does not support a complication."
        }
      ],
      "ruleOut": [
        "Mild isolated mural thickening: May occur in uncomplicated disease.",
        "Diverticula without inflammatory change: Represents diverticulosis.",
        "Normal pericolic fat: Does not support a complication."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0235",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900230",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Hepatobiliary imaging",
    "subtopic": "Liver and biliary imaging",
    "chapter": "CT of cholecystitis",
    "level": "Moderate",
    "prompt": "Which CT finding adjacent to the distended gallbladder most supports active local inflammation?",
    "options": [
      "Pericholecystic fat stranding",
      "Air confined to the stomach",
      "Normal clear surrounding fat",
      "Isolated left renal cyst"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/22/Akute_Cholezystitis_85M_-_CT_KM_pv_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Akute_Cholezystitis_85M_-_CT_KM_pv_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Akute Cholezystitis 85M - CT KM pv - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/22/Akute_Cholezystitis_85M_-_CT_KM_pv_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Inflammatory stranding around the gallbladder supports acute cholecystitis in the proper clinical setting.",
      "details": [
        "Wall enhancement and surrounding fluid can provide additional evidence.",
        "Ultrasound is typically the first-line study for suspected biliary disease."
      ],
      "whyOthers": [
        {
          "option": "Normal clear surrounding fat",
          "reason": "Does not support active pericholecystic inflammation."
        },
        {
          "option": "Isolated left renal cyst",
          "reason": "An unrelated incidental finding."
        },
        {
          "option": "Air confined to the stomach",
          "reason": "A normal luminal finding."
        }
      ],
      "ruleOut": [
        "Normal clear surrounding fat: Does not support active pericholecystic inflammation.",
        "Isolated left renal cyst: An unrelated incidental finding.",
        "Air confined to the stomach: A normal luminal finding."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0236",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900231",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Syndesmophytes",
    "level": "Moderate",
    "prompt": "What term describes the relatively vertical ossified bridges along vertebral margins in these films?",
    "options": [
      "Schmorl nodes",
      "Looser zones",
      "Marginal syndesmophytes",
      "Punched-out erosions"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/1/19/Verkalkte_Syndesmophyten_lateral_und_ventral_bei_dringendem_Va_Morbus_Bechterew_82M_-_CR_ap_und_seitlich_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Verkalkte_Syndesmophyten_lateral_und_ventral_bei_dringendem_Va_Morbus_Bechterew_82M_-_CR_ap_und_seitlich_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Verkalkte Syndesmophyten lateral und ventral bei dringendem Va Morbus Bechterew 82M - CR ap und seitlich - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/1/19/Verkalkte_Syndesmophyten_lateral_und_ventral_bei_dringendem_Va_Morbus_Bechterew_82M_-_CR_ap_und_seitlich_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Marginal syndesmophytes arise from ossification around the outer annulus and adjacent attachments.",
      "details": [
        "They may connect adjacent vertebral bodies in axial spondyloarthritis.",
        "Degenerative osteophytes tend to project more horizontally or obliquely."
      ],
      "whyOthers": [
        {
          "option": "Schmorl nodes",
          "reason": "Represent disc material herniating into vertebral endplates."
        },
        {
          "option": "Looser zones",
          "reason": "Are pseudofracture lucencies rather than bridges."
        },
        {
          "option": "Punched-out erosions",
          "reason": "Are focal lucent defects."
        }
      ],
      "ruleOut": [
        "Schmorl nodes: Represent disc material herniating into vertebral endplates.",
        "Looser zones: Are pseudofracture lucencies rather than bridges.",
        "Punched-out erosions: Are focal lucent defects."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0237",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900232",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Hepatobiliary imaging",
    "subtopic": "Liver and biliary imaging",
    "chapter": "Liver abscess",
    "level": "Moderate",
    "prompt": "A febrile patient has the low-attenuation hepatic lesion with a surrounding inflammatory rim on this contrast CT. Which diagnosis is most likely?",
    "options": [
      "Uncomplicated hemangioma",
      "Simple hepatic cyst",
      "Hepatic abscess",
      "Focal fatty sparing"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/80/Leberabszess_-_CT_axial_PV.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Leberabszess_-_CT_axial_PV.jpg",
      "alt": "Medical reference image",
      "filename": "Leberabszess - CT axial PV.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/80/Leberabszess_-_CT_axial_PV.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A low-attenuation collection with surrounding enhancement in a febrile patient favors abscess.",
      "details": [
        "Pyogenic and amebic abscesses can overlap in appearance.",
        "Clinical, microbiological and sometimes drainage findings guide treatment."
      ],
      "whyOthers": [
        {
          "option": "Simple hepatic cyst",
          "reason": "Typically lacks an inflammatory rim and systemic infection."
        },
        {
          "option": "Focal fatty sparing",
          "reason": "Usually has no fluid center or thick rim."
        },
        {
          "option": "Uncomplicated hemangioma",
          "reason": "Shows characteristic vascular enhancement rather than a purulent center."
        }
      ],
      "ruleOut": [
        "Simple hepatic cyst: Typically lacks an inflammatory rim and systemic infection.",
        "Focal fatty sparing: Usually has no fluid center or thick rim.",
        "Uncomplicated hemangioma: Shows characteristic vascular enhancement rather than a purulent center."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0238",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900233",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Femoral head viability",
    "level": "Moderate",
    "prompt": "The femoral head radiograph shows changes of osteonecrosis. Which modality is preferred if the contralateral hip becomes painful but its radiograph remains normal?",
    "options": [
      "Repeat plain radiograph alone",
      "Ultrasound alone",
      "Mammography",
      "MRI"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2f/X-ray_of_idiopathic_avascular_necrosis_of_the_femoral_head_-_Anteroposterior.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_idiopathic_avascular_necrosis_of_the_femoral_head_-_Anteroposterior.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of idiopathic avascular necrosis of the femoral head - Anteroposterior.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2f/X-ray_of_idiopathic_avascular_necrosis_of_the_femoral_head_-_Anteroposterior.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "MRI detects early marrow abnormalities of osteonecrosis before collapse is radiographically apparent.",
      "details": [
        "A serpiginous low-signal band may demarcate necrotic bone.",
        "Early recognition can affect the choice of joint-preserving management."
      ],
      "whyOthers": [
        {
          "option": "Repeat plain radiograph alone",
          "reason": "May miss early marrow ischemia."
        },
        {
          "option": "Ultrasound alone",
          "reason": "Cannot adequately assess deep subchondral marrow."
        },
        {
          "option": "Mammography",
          "reason": "Not designed for hip evaluation."
        }
      ],
      "ruleOut": [
        "Repeat plain radiograph alone: May miss early marrow ischemia.",
        "Ultrasound alone: Cannot adequately assess deep subchondral marrow.",
        "Mammography: Not designed for hip evaluation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0239",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900234",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Musculoskeletal imaging",
    "subtopic": "Skeletal and joint imaging",
    "chapter": "Fracture risk in myeloma",
    "level": "Moderate",
    "prompt": "The femoral radiograph shows widespread intramedullary lucencies. Which structural feature would most increase concern for impending pathological fracture?",
    "options": [
      "Incidental pelvic phlebolith",
      "Preserved thick cortex without pain",
      "Normal joint space width",
      "Substantial cortical destruction in a weight-bearing region"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Left_femur_with_myeloma.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Left_femur_with_myeloma.jpg",
      "alt": "Medical reference image",
      "filename": "Left femur with myeloma.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Left_femur_with_myeloma.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Extensive cortical loss in a weight-bearing bone compromises mechanical stability.",
      "details": [
        "Pain on weight bearing is an important clinical warning sign.",
        "Orthopedic assessment may be necessary for prophylactic stabilization in high-risk lesions."
      ],
      "whyOthers": [
        {
          "option": "Preserved thick cortex without pain",
          "reason": "Generally indicates lower mechanical risk."
        },
        {
          "option": "Incidental pelvic phlebolith",
          "reason": "Does not compromise femoral strength."
        },
        {
          "option": "Normal joint space width",
          "reason": "Does not directly assess the strength of the involved shaft."
        }
      ],
      "ruleOut": [
        "Preserved thick cortex without pain: Generally indicates lower mechanical risk.",
        "Incidental pelvic phlebolith: Does not compromise femoral strength.",
        "Normal joint space width: Does not directly assess the strength of the involved shaft."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0240",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900235",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Pancreatic imaging",
    "subtopic": "Pancreatic imaging",
    "chapter": "Chronic calcific pancreatitis",
    "level": "Moderate",
    "prompt": "Which organ contains the extensive clustered calcific foci on these upper abdominal CT sections?",
    "options": [
      "Both kidneys",
      "Abdominal aorta alone",
      "Gallbladder",
      "Pancreas"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/33/Chronische_Pankreatitis_mit_multiplen_kleinen_Verkalkungen_54M_-_CT_KM_arteriell_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chronische_Pankreatitis_mit_multiplen_kleinen_Verkalkungen_54M_-_CT_KM_arteriell_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Chronische Pankreatitis mit multiplen kleinen Verkalkungen 54M - CT KM arteriell - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/33/Chronische_Pankreatitis_mit_multiplen_kleinen_Verkalkungen_54M_-_CT_KM_arteriell_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The calcifications are distributed within pancreatic tissue and ducts.",
      "details": [
        "Chronic pancreatitis may cause exocrine insufficiency and diabetes.",
        "A new focal mass or abrupt ductal change warrants assessment for superimposed malignancy."
      ],
      "whyOthers": [
        {
          "option": "Gallbladder",
          "reason": "Would show calculi within a discrete right upper quadrant sac."
        },
        {
          "option": "Both kidneys",
          "reason": "Would show renal or collecting-system calcification."
        },
        {
          "option": "Abdominal aorta alone",
          "reason": "Calcification would follow the vascular wall."
        }
      ],
      "ruleOut": [
        "Gallbladder: Would show calculi within a discrete right upper quadrant sac.",
        "Both kidneys: Would show renal or collecting-system calcification.",
        "Abdominal aorta alone: Calcification would follow the vascular wall."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0241",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900236",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Breast imaging",
    "subtopic": "Breast radiography and ultrasound",
    "chapter": "Implant follow-up",
    "level": "Moderate",
    "prompt": "The chest radiograph and later CT show dense mineralization around breast prostheses. Which technique is most appropriate to assess suspected intracapsular silicone implant rupture?",
    "options": [
      "Bone scintigraphy",
      "Routine skull radiography",
      "Dedicated noncontrast silicone-sensitive MRI",
      "Barium swallow"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Kapselfibrose_Mammaimplantate_im_Roentgen_und_nach_10J_im_CT_72W_-_CR_CT_-_001.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kapselfibrose_Mammaimplantate_im_Roentgen_und_nach_10J_im_CT_72W_-_CR_CT_-_001.jpg",
      "alt": "Medical reference image",
      "filename": "Kapselfibrose Mammaimplantate im Roentgen und nach 10J im CT 72W - CR CT - 001.jpg",
      "author": "Hellerhoff",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c3/Kapselfibrose_Mammaimplantate_im_Roentgen_und_nach_10J_im_CT_72W_-_CR_CT_-_001.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Silicone-sensitive MRI sequences can demonstrate implant shell disruption and silicone distribution.",
      "details": [
        "Ultrasound is also useful in implant assessment, especially for initial evaluation.",
        "Capsular calcification alone does not establish implant rupture."
      ],
      "whyOthers": [
        {
          "option": "Routine skull radiography",
          "reason": "Does not image breast implants."
        },
        {
          "option": "Barium swallow",
          "reason": "Examines the upper gastrointestinal tract."
        },
        {
          "option": "Bone scintigraphy",
          "reason": "Does not reliably assess implant shell integrity."
        }
      ],
      "ruleOut": [
        "Routine skull radiography: Does not image breast implants.",
        "Barium swallow: Examines the upper gastrointestinal tract.",
        "Bone scintigraphy: Does not reliably assess implant shell integrity."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0242",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900237",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Ankle mortise",
    "level": "Moderate",
    "prompt": "Which projection is shown, with the tibiotalar mortise opened by internal rotation?",
    "options": [
      "Dorsoplantar foot view",
      "Mortise view",
      "True lateral view",
      "Axial calcaneal view"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f7/X-ray_of_normal_ankle_-_15_degrees_internal_rotation.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_ankle_-_15_degrees_internal_rotation.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal ankle - 15 degrees internal rotation.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f7/X-ray_of_normal_ankle_-_15_degrees_internal_rotation.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Internal rotation of approximately 15 to 20 degrees brings the ankle mortise into profile.",
      "details": [
        "The medial clear space and syndesmotic relationships can be assessed.",
        "Stress or weight-bearing views may be needed for selected instability assessments."
      ],
      "whyOthers": [
        {
          "option": "True lateral view",
          "reason": "Would superimpose the malleoli."
        },
        {
          "option": "Axial calcaneal view",
          "reason": "Targets the calcaneus from a different direction."
        },
        {
          "option": "Dorsoplantar foot view",
          "reason": "Centers on the foot rather than the ankle mortise."
        }
      ],
      "ruleOut": [
        "True lateral view: Would superimpose the malleoli.",
        "Axial calcaneal view: Targets the calcaneus from a different direction.",
        "Dorsoplantar foot view: Centers on the foot rather than the ankle mortise."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0243",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900238",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Ankle lateral view",
    "level": "Moderate",
    "prompt": "Which bone forms the large posterior heel silhouette beneath the talus in this lateral ankle image?",
    "options": [
      "Calcaneus",
      "Cuboid",
      "Navicular",
      "Distal fibula"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/02/X-ray_of_normal_ankle_-_lateral.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_ankle_-_lateral.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal ankle - lateral.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/02/X-ray_of_normal_ankle_-_lateral.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The calcaneus supports the posterior foot beneath the talus.",
      "details": [
        "Bohler angle is measured on lateral calcaneal radiographs to assess some fractures.",
        "The subtalar joint lies between the talus and calcaneus."
      ],
      "whyOthers": [
        {
          "option": "Navicular",
          "reason": "Lies anterior to the talar head."
        },
        {
          "option": "Cuboid",
          "reason": "Lies anterior to the calcaneus on the lateral foot."
        },
        {
          "option": "Distal fibula",
          "reason": "Forms the lateral malleolus above the hindfoot."
        }
      ],
      "ruleOut": [
        "Navicular: Lies anterior to the talar head.",
        "Cuboid: Lies anterior to the calcaneus on the lateral foot.",
        "Distal fibula: Forms the lateral malleolus above the hindfoot."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0244",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900239",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Lisfranc alignment",
    "level": "Moderate",
    "prompt": "Which alignment should be assessed on this dorsoplantar foot film when a Lisfranc injury is suspected?",
    "options": [
      "Medial border of second metatarsal with medial border of intermediate cuneiform",
      "Calcaneal tuberosity with distal tibial physis",
      "Distal phalanx of great toe with talar dome",
      "First metatarsal head with lateral malleolus"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/6/6f/X-ray_of_normal_right_foot_by_dorsoplantar_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_right_foot_by_dorsoplantar_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal right foot by dorsoplantar projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/6/6f/X-ray_of_normal_right_foot_by_dorsoplantar_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The second metatarsal base is normally aligned with the intermediate cuneiform.",
      "details": [
        "Weight-bearing images can reveal subtle tarsometatarsal instability.",
        "CT or MRI may identify occult fracture or ligament injury."
      ],
      "whyOthers": [
        {
          "option": "First metatarsal head with lateral malleolus",
          "reason": "These are not adjacent joint surfaces."
        },
        {
          "option": "Calcaneal tuberosity with distal tibial physis",
          "reason": "Unrelated to the tarsometatarsal joint."
        },
        {
          "option": "Distal phalanx of great toe with talar dome",
          "reason": "Not an articulation."
        }
      ],
      "ruleOut": [
        "First metatarsal head with lateral malleolus: These are not adjacent joint surfaces.",
        "Calcaneal tuberosity with distal tibial physis: Unrelated to the tarsometatarsal joint.",
        "Distal phalanx of great toe with talar dome: Not an articulation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0245",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900240",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Foot oblique view",
    "level": "Moderate",
    "prompt": "Which lateral midfoot articulation is particularly well demonstrated by this oblique foot projection?",
    "options": [
      "Temporomandibular joint",
      "Tibiofemoral joint",
      "Distal radioulnar joint",
      "Calcaneocuboid joint"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/2/2a/X-ray_of_normal_right_foot_by_oblique_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_right_foot_by_oblique_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal right foot by oblique projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/2/2a/X-ray_of_normal_right_foot_by_oblique_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "Oblique positioning reduces superimposition of lateral midfoot structures including the calcaneocuboid joint.",
      "details": [
        "The fifth metatarsal base is another important region on this projection.",
        "Orthogonal views improve detection of subtle foot fractures."
      ],
      "whyOthers": [
        {
          "option": "Tibiofemoral joint",
          "reason": "Located at the knee."
        },
        {
          "option": "Distal radioulnar joint",
          "reason": "Located at the wrist."
        },
        {
          "option": "Temporomandibular joint",
          "reason": "Located in the skull."
        }
      ],
      "ruleOut": [
        "Tibiofemoral joint: Located at the knee.",
        "Distal radioulnar joint: Located at the wrist.",
        "Temporomandibular joint: Located in the skull."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0246",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900241",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Foot weight-bearing",
    "level": "Moderate",
    "prompt": "Which feature is particularly useful to assess on this standing lateral foot radiograph?",
    "options": [
      "Cervical lordosis",
      "Medial longitudinal arch alignment",
      "Coronal knee alignment",
      "Carpal tunnel width"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/cf/X-ray_of_normal_right_foot_by_lateral_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_right_foot_by_lateral_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal right foot by lateral projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/cf/X-ray_of_normal_right_foot_by_lateral_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A weight-bearing lateral view demonstrates the arch under physiologic load.",
      "details": [
        "Meary angle compares the axes of the talus and first metatarsal.",
        "Calcaneal pitch provides another measure of arch configuration."
      ],
      "whyOthers": [
        {
          "option": "Coronal knee alignment",
          "reason": "Requires lower-limb imaging centered on the knee."
        },
        {
          "option": "Cervical lordosis",
          "reason": "Not included in the field."
        },
        {
          "option": "Carpal tunnel width",
          "reason": "A wrist structure."
        }
      ],
      "ruleOut": [
        "Coronal knee alignment: Requires lower-limb imaging centered on the knee.",
        "Cervical lordosis: Not included in the field.",
        "Carpal tunnel width: A wrist structure."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0247",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900242",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Chest frontal view",
    "level": "Moderate",
    "prompt": "On this normal PA chest radiograph, which chamber forms most of the right lower cardiac border?",
    "options": [
      "Right atrium",
      "Left ventricle",
      "Left atrium",
      "Right ventricle"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg",
      "alt": "Medical reference image",
      "filename": "Normal posteroanterior (PA) chest radiograph (X-ray).jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Normal_posteroanterior_%28PA%29_chest_radiograph_%28X-ray%29.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The right atrium forms most of the normal right cardiac silhouette below the SVC.",
      "details": [
        "Loss of this border may localize adjacent disease to the right middle lobe.",
        "PA projection reduces cardiac magnification compared with portable AP imaging."
      ],
      "whyOthers": [
        {
          "option": "Left ventricle",
          "reason": "Forms the left lower cardiac contour."
        },
        {
          "option": "Left atrium",
          "reason": "Mostly posterior, not the normal right lower border."
        },
        {
          "option": "Right ventricle",
          "reason": "Mainly anterior and best assessed in lateral profile."
        }
      ],
      "ruleOut": [
        "Left ventricle: Forms the left lower cardiac contour.",
        "Left atrium: Mostly posterior, not the normal right lower border.",
        "Right ventricle: Mainly anterior and best assessed in lateral profile."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0248",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900243",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Chest lateral view",
    "level": "Moderate",
    "prompt": "Which cardiac chamber is immediately posterior to the sternum on this normal lateral chest image?",
    "options": [
      "Right ventricle",
      "Left atrium",
      "Right atrium",
      "Left ventricle"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Normal_lateral_chest_radiograph_%28X-ray%29.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Normal_lateral_chest_radiograph_%28X-ray%29.jpg",
      "alt": "Medical reference image",
      "filename": "Normal lateral chest radiograph (X-ray).jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Normal_lateral_chest_radiograph_%28X-ray%29.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The right ventricle forms the anterior surface of the heart on lateral imaging.",
      "details": [
        "Retrosternal and retrocardiac spaces are important review regions.",
        "The lateral view may reveal lesions obscured by the heart on the frontal film."
      ],
      "whyOthers": [
        {
          "option": "Left atrium",
          "reason": "More posterior and superior."
        },
        {
          "option": "Left ventricle",
          "reason": "Forms much of the posteroinferior cardiac border."
        },
        {
          "option": "Right atrium",
          "reason": "Does not form most of the anterior ventricular contour."
        }
      ],
      "ruleOut": [
        "Left atrium: More posterior and superior.",
        "Left ventricle: Forms much of the posteroinferior cardiac border.",
        "Right atrium: Does not form most of the anterior ventricular contour."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0249",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900244",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Dental imaging",
    "subtopic": "Dental radiography",
    "chapter": "Panoramic radiography",
    "level": "Moderate",
    "prompt": "Which teeth remain unerupted and angulated posterior to the mandibular second molars in this panoramic image?",
    "options": [
      "First premolars",
      "Mandibular third molars",
      "Central incisors",
      "Maxillary canines"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Basic_panoramic_radiograph.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Basic_panoramic_radiograph.jpg",
      "alt": "Medical reference image",
      "filename": "Basic panoramic radiograph.jpg",
      "author": "Coronation Dental Specialty Group",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/5/5c/Basic_panoramic_radiograph.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The posterior mandibular teeth are unerupted third molars with mesioangular orientation.",
      "details": [
        "Panoramic imaging surveys both jaws and the mandibular canal.",
        "Cone-beam CT may be considered when the relationship to the inferior alveolar canal is uncertain and affects management."
      ],
      "whyOthers": [
        {
          "option": "Central incisors",
          "reason": "Located at the anterior midline."
        },
        {
          "option": "First premolars",
          "reason": "Located anterior to molars and erupted here."
        },
        {
          "option": "Maxillary canines",
          "reason": "Located in the upper dental arch."
        }
      ],
      "ruleOut": [
        "Central incisors: Located at the anterior midline.",
        "First premolars: Located anterior to molars and erupted here.",
        "Maxillary canines: Located in the upper dental arch."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0250",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900245",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Elbow AP",
    "level": "Moderate",
    "prompt": "Which distal humeral articular surface meets the radial head in this frontal elbow radiograph?",
    "options": [
      "Capitellum",
      "Trochlea",
      "Medial epicondyle",
      "Olecranon fossa"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/36/X-ray_of_normal_elbow_by_anteroposterior_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_elbow_by_anteroposterior_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal elbow by anteroposterior projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/36/X-ray_of_normal_elbow_by_anteroposterior_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The capitellum is the rounded lateral humeral articular surface for the radial head.",
      "details": [
        "The radiocapitellar alignment should be maintained across elbow projections.",
        "Disruption can indicate radial head dislocation."
      ],
      "whyOthers": [
        {
          "option": "Trochlea",
          "reason": "Articulates primarily with the ulna."
        },
        {
          "option": "Medial epicondyle",
          "reason": "A nonarticular attachment region."
        },
        {
          "option": "Olecranon fossa",
          "reason": "Receives the olecranon during extension."
        }
      ],
      "ruleOut": [
        "Trochlea: Articulates primarily with the ulna.",
        "Medial epicondyle: A nonarticular attachment region.",
        "Olecranon fossa: Receives the olecranon during extension."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0251",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900246",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Elbow lateral",
    "level": "Moderate",
    "prompt": "On this normal lateral elbow film, which ulnar process forms the prominent posterior tip of the elbow?",
    "options": [
      "Ulnar styloid",
      "Coronoid process",
      "Radial tuberosity",
      "Olecranon"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/f/f5/X-ray_of_normal_elbow_by_lateral_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_elbow_by_lateral_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal elbow by lateral projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/f/f5/X-ray_of_normal_elbow_by_lateral_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The olecranon forms the posterior projection of the proximal ulna.",
      "details": [
        "It inserts into the olecranon fossa during extension.",
        "The triceps tendon attaches to the olecranon."
      ],
      "whyOthers": [
        {
          "option": "Coronoid process",
          "reason": "Projects anteriorly."
        },
        {
          "option": "Radial tuberosity",
          "reason": "Located on the proximal radius."
        },
        {
          "option": "Ulnar styloid",
          "reason": "Located at the distal wrist."
        }
      ],
      "ruleOut": [
        "Coronoid process: Projects anteriorly.",
        "Radial tuberosity: Located on the proximal radius.",
        "Ulnar styloid: Located at the distal wrist."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0252",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900247",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Hand PA",
    "level": "Moderate",
    "prompt": "Which carpal bone lies immediately distal to the radius on the radial side, near the anatomical snuffbox?",
    "options": [
      "Hamate",
      "Scaphoid",
      "Pisiform",
      "Capitate"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/e/e2/X-ray_of_normal_hand_by_dorsoplantar_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_hand_by_dorsoplantar_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal hand by dorsoplantar projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/e/e2/X-ray_of_normal_hand_by_dorsoplantar_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The scaphoid bridges the proximal and distal carpal rows on the radial side.",
      "details": [
        "Its proximal pole has relatively vulnerable retrograde blood supply.",
        "Occult scaphoid fracture may require MRI when initial radiographs are negative."
      ],
      "whyOthers": [
        {
          "option": "Pisiform",
          "reason": "Lies on the ulnar volar side."
        },
        {
          "option": "Hamate",
          "reason": "Lies in the distal ulnar carpal row."
        },
        {
          "option": "Capitate",
          "reason": "Lies centrally in the distal row."
        }
      ],
      "ruleOut": [
        "Pisiform: Lies on the ulnar volar side.",
        "Hamate: Lies in the distal ulnar carpal row.",
        "Capitate: Lies centrally in the distal row."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0253",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900248",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Hand oblique",
    "level": "Moderate",
    "prompt": "The thumb metacarpal base articulates with which carpal bone in this hand view?",
    "options": [
      "Trapezium",
      "Trapezoid",
      "Triquetrum",
      "Lunate"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/8/8e/X-ray_of_normal_hand_by_oblique_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_normal_hand_by_oblique_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of normal hand by oblique projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/8/8e/X-ray_of_normal_hand_by_oblique_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The first carpometacarpal joint is formed by the trapezium and first metacarpal.",
      "details": [
        "Its saddle configuration permits opposition.",
        "Intra-articular fractures at the thumb metacarpal base can disrupt this joint."
      ],
      "whyOthers": [
        {
          "option": "Trapezoid",
          "reason": "Articulates chiefly with the second metacarpal."
        },
        {
          "option": "Lunate",
          "reason": "Part of the proximal carpal row."
        },
        {
          "option": "Triquetrum",
          "reason": "An ulnar proximal carpal bone."
        }
      ],
      "ruleOut": [
        "Trapezoid: Articulates chiefly with the second metacarpal.",
        "Lunate: Part of the proximal carpal row.",
        "Triquetrum: An ulnar proximal carpal bone."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0254",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900249",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Knee AP",
    "level": "Moderate",
    "prompt": "Which bone identifies the lateral side of this normal frontal knee radiograph?",
    "options": [
      "Tibial spine",
      "Medial femoral condyle",
      "Patella",
      "Fibula"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/3/35/X-ray_of_a_normal_knee_by_anteroposterior_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_a_normal_knee_by_anteroposterior_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of a normal knee by anteroposterior projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/3/35/X-ray_of_a_normal_knee_by_anteroposterior_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The fibular head lies lateral to the proximal tibia.",
      "details": [
        "The common fibular nerve passes around the fibular neck.",
        "Weight-bearing frontal views are useful for evaluating tibiofemoral compartment narrowing."
      ],
      "whyOthers": [
        {
          "option": "Patella",
          "reason": "Lies anteriorly near the midline."
        },
        {
          "option": "Tibial spine",
          "reason": "A central intercondylar structure."
        },
        {
          "option": "Medial femoral condyle",
          "reason": "Defines the medial compartment rather than lateral side."
        }
      ],
      "ruleOut": [
        "Patella: Lies anteriorly near the midline.",
        "Tibial spine: A central intercondylar structure.",
        "Medial femoral condyle: Defines the medial compartment rather than lateral side."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0255",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900250",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Knee lateral",
    "level": "Moderate",
    "prompt": "Which radiographic ratio can be used on this lateral knee projection to assess patellar height?",
    "options": [
      "Insall-Salvati ratio",
      "Cardiothoracic ratio",
      "Bohler angle",
      "Cobb angle"
    ],
    "correctIndex": 0,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/X-ray_of_a_normal_knee_by_lateral_projection.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_a_normal_knee_by_lateral_projection.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of a normal knee by lateral projection.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/0/09/X-ray_of_a_normal_knee_by_lateral_projection.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The Insall-Salvati ratio compares patellar tendon length with patellar length.",
      "details": [
        "An increased ratio suggests patella alta and a reduced ratio suggests patella baja.",
        "A properly positioned lateral view improves reproducibility of the measurement."
      ],
      "whyOthers": [
        {
          "option": "Bohler angle",
          "reason": "Assesses the calcaneus."
        },
        {
          "option": "Cardiothoracic ratio",
          "reason": "Assesses frontal chest radiographs."
        },
        {
          "option": "Cobb angle",
          "reason": "Measures spinal curvature."
        }
      ],
      "ruleOut": [
        "Bohler angle: Assesses the calcaneus.",
        "Cardiothoracic ratio: Assesses frontal chest radiographs.",
        "Cobb angle: Measures spinal curvature."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0256",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900251",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Patellar skyline",
    "level": "Moderate",
    "prompt": "Which articulation is directly profiled on this tangential knee image?",
    "options": [
      "Tarsometatarsal joint",
      "Patellofemoral joint",
      "Proximal tibiofibular joint",
      "Medial tibiofemoral compartment"
    ],
    "correctIndex": 1,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/4/4f/X-ray_of_a_normal_patella.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:X-ray_of_a_normal_patella.jpg",
      "alt": "Medical reference image",
      "filename": "X-ray of a normal patella.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/4/4f/X-ray_of_a_normal_patella.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "A skyline projection demonstrates the patellar facets and femoral trochlea.",
      "details": [
        "It helps assess patellar tilt, subluxation and compartmental degeneration.",
        "Projection angle and knee flexion influence the apparent joint space."
      ],
      "whyOthers": [
        {
          "option": "Proximal tibiofibular joint",
          "reason": "Lies laterally below the knee."
        },
        {
          "option": "Medial tibiofemoral compartment",
          "reason": "Best evaluated on frontal weight-bearing films."
        },
        {
          "option": "Tarsometatarsal joint",
          "reason": "Located in the foot."
        }
      ],
      "ruleOut": [
        "Proximal tibiofibular joint: Lies laterally below the knee.",
        "Medial tibiofemoral compartment: Best evaluated on frontal weight-bearing films.",
        "Tarsometatarsal joint: Located in the foot."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0257",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900252",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Shoulder Grashey view",
    "level": "Moderate",
    "prompt": "What is the main purpose of the projection shown with the glenoid joint surface in profile?",
    "options": [
      "Demonstrate the odontoid through the mouth",
      "Superimpose both femoral condyles",
      "Assess the ankle syndesmosis",
      "Open the glenohumeral joint space"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Anteroposterior_glenoid_%28Grashey_view%29_X-ray_of_a_normal_shoulder.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Anteroposterior_glenoid_%28Grashey_view%29_X-ray_of_a_normal_shoulder.jpg",
      "alt": "Medical reference image",
      "filename": "Anteroposterior glenoid (Grashey view) X-ray of a normal shoulder.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/c/c2/Anteroposterior_glenoid_%28Grashey_view%29_X-ray_of_a_normal_shoulder.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The Grashey projection aligns the beam with the glenoid plane to display the glenohumeral joint space.",
      "details": [
        "It reduces overlap between the humeral head and glenoid.",
        "Joint space narrowing and articular alignment can be assessed more directly."
      ],
      "whyOthers": [
        {
          "option": "Superimpose both femoral condyles",
          "reason": "A knee positioning objective."
        },
        {
          "option": "Demonstrate the odontoid through the mouth",
          "reason": "A cervical spine view."
        },
        {
          "option": "Assess the ankle syndesmosis",
          "reason": "Requires an ankle view."
        }
      ],
      "ruleOut": [
        "Superimpose both femoral condyles: A knee positioning objective.",
        "Demonstrate the odontoid through the mouth: A cervical spine view.",
        "Assess the ankle syndesmosis: Requires an ankle view."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0258",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900253",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Scapular Y view",
    "level": "Moderate",
    "prompt": "On this scapular Y projection, where should the humeral head be centered in a normally aligned shoulder?",
    "options": [
      "At the medial scapular border",
      "Within the acromioclavicular joint",
      "Below the inferior scapular angle",
      "At the intersection of the scapular Y"
    ],
    "correctIndex": 3,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Y-projection_X-ray_of_a_normal_shoulder.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Y-projection_X-ray_of_a_normal_shoulder.jpg",
      "alt": "Medical reference image",
      "filename": "Y-projection X-ray of a normal shoulder.jpg",
      "author": "Mikael Häggström, M.D.",
      "license": "CC0 1.0",
      "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/7/7b/Y-projection_X-ray_of_a_normal_shoulder.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The intersection of the scapular body, acromion and coracoid corresponds to the glenoid region.",
      "details": [
        "Anterior or posterior displacement from this center can indicate dislocation.",
        "An axillary or modified axillary projection can help confirm alignment."
      ],
      "whyOthers": [
        {
          "option": "At the medial scapular border",
          "reason": "Would not align with the glenoid."
        },
        {
          "option": "Below the inferior scapular angle",
          "reason": "Would indicate gross displacement."
        },
        {
          "option": "Within the acromioclavicular joint",
          "reason": "Not the glenohumeral articulation."
        }
      ],
      "ruleOut": [
        "At the medial scapular border: Would not align with the glenoid.",
        "Below the inferior scapular angle: Would indicate gross displacement.",
        "Within the acromioclavicular joint: Not the glenohumeral articulation."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0259",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  },
  {
    "id": "RAD-Q-900254",
    "subjectId": "radiology",
    "subject": "Radiology",
    "topic": "Radiographic anatomy",
    "subtopic": "Anatomy and projection assessment",
    "chapter": "Lateral skull",
    "level": "Moderate",
    "prompt": "Which bony depression visible above the sphenoid sinus houses the pituitary gland?",
    "options": [
      "Mastoid air cells",
      "Mandibular fossa",
      "Sella turcica",
      "Cribriform plate"
    ],
    "correctIndex": 2,
    "questionType": "single",
    "media": {
      "kind": "image",
      "src": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Lat_lebka.jpg",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lat_lebka.jpg",
      "alt": "Medical reference image",
      "filename": "Lat lebka.jpg",
      "author": "Tomáš Vendiš",
      "license": "CC BY 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/3.0/",
      "imageOrigin": "real-reference",
      "changes": "None by MedSpore",
      "originalSrc": "https://upload.wikimedia.org/wikipedia/commons/a/a4/Lat_lebka.jpg",
      "creditRegistry": "https://radiologytrainee.org/credits/",
      "verification": "Image opened via web during source review; attribution from credit registry or Commons file page. Local browser loading not tested."
    },
    "explanation": {
      "quick": "The sella turcica is a saddle-shaped depression in the sphenoid bone.",
      "details": [
        "MRI is the preferred modality for detailed assessment of the pituitary and parasellar region.",
        "Sellar enlargement on a skull radiograph is nonspecific and does not establish tumor type."
      ],
      "whyOthers": [
        {
          "option": "Cribriform plate",
          "reason": "Forms part of the anterior cranial fossa floor."
        },
        {
          "option": "Mastoid air cells",
          "reason": "Lie posterior to the middle ear."
        },
        {
          "option": "Mandibular fossa",
          "reason": "Forms part of the temporomandibular joint."
        }
      ],
      "ruleOut": [
        "Cribriform plate: Forms part of the anterior cranial fossa floor.",
        "Mastoid air cells: Lie posterior to the middle ear.",
        "Mandibular fossa: Forms part of the temporomandibular joint."
      ],
      "media": null
    },
    "tags": [
      "Image-based",
      "Original practice question"
    ],
    "reviewStatus": "User-approved preliminary selection; independent image, license and medical review pending.",
    "sourceId": "RAD-VIS-B3-0260",
    "auditStatus": "PRIORITY_REVIEW",
    "auditFlags": ""
  }
];
