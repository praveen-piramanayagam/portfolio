# Aravind Eye Hospital — Healthcare Analytics Case Study

**Fast-Track Sub-Clinic for Stable Glaucoma Patients**  
Aravind Eye Hospital, Madurai · May–June 2026 · Praveen P

[← Portfolio home](https://praveendigitalportfolio.netlify.app/) · [Open the HTML dashboard report](./aravind-glaucoma-case-study.html)

> **Interpretation note:** The 183 patients/day figure is a planning estimate, not a confirmed clinically eligible cohort. Eligibility must be validated by the treating ophthalmology team. The workload comparison is a scenario, not a measured improvement from a completed pilot. No pilot has been completed.

---

Fast-Track Sub-Clinic for Stable Glaucoma Patients | Praveen P  
Healthcare Analytics · Project Case Study  
A Study on the Feasibility of a Fast-Track Sub-Clinic for Stable Glaucoma Patients  
Aravind Eye Hospital, Madurai · May–June 2026 · by Praveen P  
501,016OPD records, 2021–2025  
474patients/day (2025)  
183Suspect/OHT planning pool/day  
68 → 42patients per doctor/day (scenario)  

## 1. Introduction

High-volume outpatient departments struggle with variable arrivals, recurring follow-ups and limited specialist time. Glaucoma needs lifelong monitoring, so its OPD carries both new and review patients all year, creating continuous demand for consultations and resources.  
This project analyses about five years of glaucoma outpatient data at Aravind Eye Hospital, Madurai, to understand demand, follow-up patterns, workload and specialist capacity. It then tests whether a fast-track sub-clinic for clinically suitable, stable Suspect/OHT patients is operationally feasible.  

## Research gap

Existing work covers patient flow, waiting time, queues, capacity and forecasting separately. Few studies combine them in one Business Analytics framework for a high-volume glaucoma OPD. This study joins descriptive, statistical, predictive and prescriptive analytics.  

## Objectives

Analyse five years of data for volume, diagnosis and follow-up patterns  
Test relationships and differences in demand statistically  
Forecast demand and its capacity implications  
Evaluate specialist workload and resource use  
Estimate the pool of suitable stable Suspect/OHT patients with clinician-guided criteria  
Run a scenario analysis of a dedicated fast-track pathway  
Recommend improvements to patient flow and capacity planning  

## Scope

The study covers the Glaucoma OPD of Aravind Eye Hospital, Madurai. It is management- and operations-oriented: it does not decide clinical stability or treatment. Eligibility for the proposed pathway rests on clinician-guided criteria and approved hospital protocols.  

## 2. Company Profile

Aravind Eye Hospital, Madurai, was founded in 1976 by Dr. G. Venkataswamy with 11 beds. It was the first hospital of the Aravind Eye Care System, built to make quality eye care accessible and affordable. Its model combines high-volume care, efficient resource use, specialised services, outreach, training and research.  
The Glaucoma Department handles new patients and a large review population. A typical journey runs: Registration → Initial Assessment → Diagnostic Tests → Consultation → Investigation (if needed) → Counselling → Follow-up.  
Suspect/OHT patients are the group of interest: some may be stable and need routine monitoring rather than the specialist attention complex cases require. The volume found in the data is a planning pool, not a confirmed transfer number. Clinical eligibility is confirmed by the treating ophthalmologist.  

## 3. Review of Literature

Fourteen studies were reviewed, mostly using Discrete-Event Simulation (DES), queueing theory and bottleneck analysis. The main lessons:  
DES helps find bottlenecks and test resource policies before implementation, including in a glaucoma clinic (Guo et al., 2019) and in emergency care (Hassanzadeh et al., 2026).  
Arrival and service rates explain waiting time (Cho et al., 2017); clinic layout shapes patient flow (Sailer et al., 2025).  
Evidence from banks, airports, retail and manufacturing shows staffing and counter allocation can be tested by simulation.  
Fixing one step may not improve the whole system (Rocha & Lopes, 2022), and no single intervention wins on every measure (Füllsack et al., 2024).  
Gap: little work integrates historical workload analysis, forecasting, patient-category identification, doctor workload and alternative-pathway evaluation in one glaucoma OPD setting. This project does.  
Research Methodology  
A descriptive and analytical design, supported by predictive and prescriptive analytics, on secondary data from the Glaucoma OPD records (visits, diagnosis, follow-up). A census approach was used: about 5 lakh records over five years, including 368,363 in the detailed 2025 dataset. Data was prepared in Excel and Power Query, analysed with SPSS/JMP and Power BI, using descriptive statistics, Chi-Square, ANOVA, correlation, regression, forecasting and scenario analysis.  

## 4. Data Analysis & Dashboards

Overall workload  
Annual glaucoma OPD records  
2021  
82,668  
2022  
99,760 · +20.67%  
2023  
103,743 · +3.99%  
2024  
105,984 · +2.16%  
2025  
108,861 · +2.71%  
Workload rose every year, with the biggest jump from 2021 to 2022. Growth moderated afterwards but kept climbing, which supports long-term capacity planning rather than planning from one year's volume.  
New vs review patients  
Review share of total workload  
2021  
18,27264,396 · 77.9%  
2022  
25,21174,549 · 74.7%  
2023  
26,53377,210 · 74.4%  
2024  
25,58780,397 · 75.9%  
2025  
25,19083,671 · 76.9%  
NewReview  
Review patients consistently form about three-quarters of the workload, so recurring monitoring is the main source of pressure. This makes segmentation by clinical stability worth considering.  
Primary glaucoma  
Over 2021–2025 the primary glaucoma data holds 84,913 new and 283,449 review patients (368,362 records).  
Primary glaucoma: new vs review  
2021  
28,18334,774  
2022  
18,13859,146  
2023  
13,80966,221  
2024  
12,64362,914  
2025  
12,14060,394  
New primary visits fell from 28,183 to 12,140 while review visits rose from 34,774 to 60,394: the workload has shifted decisively towards continuing care.  
Patient classification for planning  
Category  
Treatment in study  
Suspect/OHT  
Identified separately as the potential stable fast-track planning group  
Other Primary Glaucoma  
Kept as a separate group for forecasting and workload comparison  
Secondary Glaucoma  
Excluded from the stable sub-clinic group (clinical complexity)  
An operational planning framework; it does not replace clinical judgement.  
2025 daily workload  
Average patients per day, 2025  
474  
Suspect/OHT: 183 (≈39%)  
Other glaucoma (primary + secondary): 291 (≈61%)  
Monthly 80th-percentile load ranged from 151 to 183 for Suspect/OHT, 80 to 92 for primary glaucoma and 173 to 199 for other glaucoma, with total daily load between 413 and 462. Planning should account for peak months, not only the annual average.  
Measure  
Value  
Average glaucoma workload  
474 patients/day  
OP doctors  
7/day  
Workload per OP doctor  
474 ÷ 7 ≈ 68/day  
Potential stable-clinic workload  
183/day  
Remaining regular OPD  
291/day  
68/day is a comparison ratio, not an ideal clinical capacity; real capacity depends on case complexity, consultation time, investigations and counselling.  

## Predictive analysis

Using 120 monthly observations (Jan 2021–Dec 2025), Linear Regression and Random Forest Regression were compared on MAE, RMSE, MAPE and R² for Other Primary Glaucoma and Suspect/OHT. Random Forest gave lower validation errors for both groups and was selected.  
Group  
Model  
MAE  
RMSE  
MAPE  
R²  
Other Primary  
Random Forest  
169.01  
225.95  
5.83%  
0.128  
Suspect/OHT  
Random Forest  
195.94  
235.85  
6.45%  
-0.099  
Group  
2026  
2027  
Change  
Other Primary Glaucoma  
35,718  
35,520  
-198 (-0.55%)  
Suspect/OHT  
35,988  
35,911  
-77 (-0.21%)  
Demand is expected to stay steady, so the department should plan for continuing workload rather than a drop.  
Suspect/OHT monthly peak forecast, 2026 vs 2027  
190170150  
JanFebMarAprMayJunJulAugSepOctNovDec  
188  
20262027  
April peaks in both years (188 in 2026, 186 in 2027). Caveat: the series is labelled a monthly peak count but is used as patients/day in the staffing table, so the hospital-approved dataset should confirm the unit before staffing decisions.  

## Scenario analysis: before and after

If the 183/day pool is managed in a separate clinic  
Regular OPD today474patients/day · ~68 per doctor  
After the shift291patients/day · ~42 per doctor  
Total demand does not shrink; suitable workload is redistributed across 7 existing OP doctors. This could free specialist time for complex, unstable and investigation-intensive cases.  
Year  
Peak workload  
Proposed staff  
Patients/doctor  
2026  
188  
3 junior fellows  
~63  
2027  
186  
3 junior fellows  
~62  
A preliminary staffing scenario (about 61 per fellow at the 2025 level), to be validated in a pilot.  

## 5. Proposed Service Model


## Fast-track sub-clinic workflow

Registration ~2 min→Triage ~5 min (verify stability)→Vision/RR test→IOP (I-care)→Dilatation ~5 min→Doctor consultation→OCT / HFA / Fundus if needed→Counselling ~10 min→Escalate complex or unstable cases to main OPD→Documentation & next review  
Pathway  
Indicative time  
Without dilatation (registration, triage, vision/RR, IOP, consultation)  
~15–20 min  
With dilatation alone  
~40–45 min  
With investigation (OCT ~15 min, HFA 20–30 min, fundus ~5 min)  
~60–90 min  
Indicative times, to be validated with patient-level timestamps during a pilot.  

## Operational feasibility

Dimension  
Finding  
Demand  
High and sustained: 82,668 to 108,861 records a year  
Eligible pool  
~183/day (≈39%); eligibility must be clinically confirmed  
Specialist workload  
Could fall from ~68 to ~42 per doctor/day  
Forecast  
Random Forest; MAPE 5.83% and 6.45%; demand stays substantial  
Staffing  
3 junior fellows (~61–63 patients each); needs a pilot  
Infrastructure  
Dedicated space, routine assessment and diagnostic access  
Clinical control  
Clinician-guided eligibility; escalation of complex or unstable cases  

## Key findings

501,016 records in 2021–2025; annual workload up from 82,668 to 108,861.  
Review patients form the majority; primary glaucoma is strongly review-driven (283,449 review records).  
2025 planning workload: 474/day, with 183 Suspect/OHT (~39%) and 291 other glaucoma.  
Random Forest selected for both forecast groups; demand stays substantial in 2026–2027.  
Separating the pool could reduce regular OPD load to ~291/day; triage and escalation are essential conditions.  

## 6. Conclusion, Suggestions & Limitations


## Conclusion

Glaucoma OPD workload at Aravind Eye Hospital, Madurai, is high, rising and dominated by review visits. If about 183 clinically eligible Suspect/OHT patients a day were managed in a separately staffed pathway, the regular OPD could fall from about 474 to 291 patients a day, easing per-doctor load from ~68 to ~42 and giving specialists more time for complex cases.  
The study finds the fast-track sub-clinic operationally feasible for further evaluation. It does not claim immediate implementation or that all 183 patients can be shifted. It should be a complementary pathway with clinician-guided eligibility, separate staffing, clear escalation and a pilot first.  

## Suggestions

Run a pilot before full-scale adoption.  
Define clinician-approved eligibility criteria (stability, risk level, investigation needs).  
Keep a clear escalation route to the main glaucoma OPD.  
Staff the clinic separately so the workload reduction isn't offset by moving the same doctors; test the three-fellow model in the pilot.  
Track waiting time, consultation time, throughput, referral rate and patient satisfaction before and after.  
Monitor monthly workload for peaks; review forecasts against actual volumes and retrain when needed.  
Provide dedicated space, diagnostics, seating, documentation systems and signage; use a management dashboard.  

## Limitations

Relies on the completeness and classification of historical secondary data (2021–2025) from one department.  
The 183/day figure is a planning estimate, not a confirmed eligible population.  
The doctor-capacity calculation assumes equal workload across seven doctors.  
Forecasts may differ from actual demand; the monthly-vs-daily unit needs confirming.  
No pilot has been completed, so gains in waiting time, satisfaction or productivity are not yet shown; no cost-benefit analysis was done.  
The study does not determine clinical stability, treatment or eligibility.  

## Future directions

Pilot the clinic and compare pre- and post-implementation performance, using patient-level timestamps.  
Build a Discrete-Event Simulation to test staffing, layouts, routing rules and diagnostic resources.  
Develop a richer forecast with seasonality, and assess financial feasibility.  
Study patient and staff experience and the referral rate back to the main OPD.  
Explore similar pathways for other low-complexity groups, subject to clinical approval, and build an integrated monitoring dashboard.  
Project done by Praveen. P  
PGDM, Thiagarajar School of Business (TSM), Madurai  
Phone: 9384991464  
Email: praveennayagam18@gmail.com  
