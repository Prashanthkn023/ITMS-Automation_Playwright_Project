# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: incident-management\incident_overview.spec.ts >> ITMS Incident Management - Overview and List Testing >> TC_IM_13 - Verify the working of reset button functionality inside the filter table button (Control Presence Check) @functional
- Location: tests\incident-management\incident_overview.spec.ts:65:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Incidents Overview')
Expected: visible
Error: strict mode violation: getByText('Incidents Overview') resolved to 2 elements:
    1) <h6 class="MuiTypography-root MuiTypography-h6 tss-1n5l4oi-MUIDataTableToolbar-titleText css-9w5hq8">INCIDENTS OVERVIEW</h6> aka getByRole('toolbar', { name: 'Table Toolbar' }).getByText('INCIDENTS OVERVIEW')
    2) <caption class="tss-1opebqo-MUIDataTable-caption">INCIDENTS OVERVIEW</caption> aka getByRole('caption')

Call log:
  - Expect "toBeVisible" getByText('Incidents Overview') with timeout 20000ms
  - waiting for getByText('Incidents Overview')

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - banner [ref=e6]:
    - generic [ref=e7]:
      - button "menu" [active] [ref=e8] [cursor=pointer]
      - generic [ref=e11]:
        - img "Nature" [ref=e12]
        - generic [ref=e13]:
          - generic [ref=e14]: INTEGRATED TRAFFIC MANAGEMENT SYSTEM
          - generic [ref=e15]: ஒருங்கிணைந்த போக்குவரத்து மேலாண்மை அமைப்பு
      - generic [ref=e16]:
        - button "CHENNAI" [ref=e18] [cursor=pointer]
        - generic [ref=e25]:
          - combobox [ref=e26] [cursor=pointer]: English
          - textbox [aria-hidden]: en
        - button "incident notifications" [ref=e27] [cursor=pointer]:
          - generic [ref=e28]: "0"
        - button "theme" [ref=e31] [cursor=pointer]
        - button "account of current user" [ref=e34] [cursor=pointer]
  - generic [ref=e37]:
    - generic [ref=e38]:
      - generic [ref=e39]: INCIDENT MANAGEMENT
      - tablist [ref=e42]:
        - tab "INCIDENTS" [selected] [ref=e43] [cursor=pointer]
      - generic [ref=e45]: 22-12-2026 10:21 AM
    - generic [ref=e52]:
      - generic [ref=e55]:
        - toolbar "Table Toolbar" [ref=e56]:
          - heading [level=6] [ref=e59]: INCIDENTS OVERVIEW
          - generic [ref=e60]:
            - button "View Columns" [ref=e62] [cursor=pointer]
            - generic [ref=e65]:
              - generic [ref=e68]:
                - button "Start Date" [ref=e69] [cursor=pointer]:
                  - generic [ref=e70]:
                    - generic [ref=e71]: Start Date
                    - generic [ref=e72]: 21-12-2026
                  - textbox [ref=e77]: 2026-12-21
                - button "End Date" [ref=e78] [cursor=pointer]:
                  - generic [ref=e79]:
                    - generic [ref=e80]: End Date
                    - generic [ref=e81]: 22-12-2026
                  - textbox [ref=e86]: 2026-12-22
                - button "apply" [ref=e87] [cursor=pointer]
              - button "Filter & Search" [ref=e88] [cursor=pointer]:
                - generic [ref=e89]: "0"
              - generic "Download incidents" [ref=e92]:
                - button [ref=e93] [cursor=pointer]
        - grid "INCIDENTS OVERVIEW" [ref=e97]:
          - caption [ref=e98]: INCIDENTS OVERVIEW
          - rowgroup [ref=e99]:
            - row [ref=e100]:
              - columnheader "Sort" [ref=e101]:
                - button "Sort" [ref=e103] [cursor=pointer]:
                  - generic [ref=e104]:
                    - generic [ref=e105]: S.no
                    - generic:
                      - button
              - columnheader "Sort" [ref=e106]:
                - button "Sort" [ref=e108] [cursor=pointer]:
                  - generic [ref=e109]:
                    - generic [ref=e110]: Incident Id
                    - generic:
                      - button
              - columnheader "Sort" [ref=e111]:
                - button "Sort" [ref=e113] [cursor=pointer]:
                  - generic [ref=e114]:
                    - generic [ref=e115]: Incident Type
                    - generic:
                      - button
              - columnheader "Sort" [ref=e116]:
                - button "Sort" [ref=e118] [cursor=pointer]:
                  - generic [ref=e119]:
                    - generic [ref=e120]: Date
                    - generic:
                      - button
              - columnheader "Sort" [ref=e121]:
                - button "Sort" [ref=e123] [cursor=pointer]:
                  - generic [ref=e124]:
                    - generic [ref=e125]: Source
                    - generic:
                      - button
              - columnheader "Sort" [ref=e126]:
                - button "Sort" [ref=e128] [cursor=pointer]:
                  - generic [ref=e129]:
                    - generic [ref=e130]: Severity
                    - generic:
                      - button
              - columnheader "Sort" [ref=e131]:
                - button "Sort" [ref=e133] [cursor=pointer]:
                  - generic [ref=e134]:
                    - generic [ref=e135]: Location
                    - generic:
                      - button
              - columnheader "Sort" [ref=e136]:
                - button "Sort" [ref=e138] [cursor=pointer]:
                  - generic [ref=e139]:
                    - generic [ref=e140]: Status
                    - generic:
                      - button
              - columnheader "Sort" [ref=e141]:
                - button "Sort" [ref=e143] [cursor=pointer]:
                  - generic [ref=e144]:
                    - generic [ref=e145]: Current SOP
                    - generic:
                      - button
          - rowgroup [ref=e146]:
            - row [ref=e147] [cursor=pointer]:
              - gridcell "1" [ref=e148]
              - gridcell "ATCS49821857" [ref=e150]
              - gridcell "CONGESTION" [ref=e152]
              - gridcell "22-12-26 10:17 AM" [ref=e154]
              - gridcell "ATCS" [ref=e156]
              - gridcell "High" [ref=e158]
              - gridcell "ANNA SQUARE" [ref=e160]
              - gridcell "Unassigned" [ref=e162]
              - gridcell [ref=e164]:
                - button "START" [ref=e166]
            - row [ref=e167] [cursor=pointer]:
              - gridcell "2" [ref=e168]
              - gridcell "ATCS49821855" [ref=e170]
              - gridcell "CONGESTION" [ref=e172]
              - gridcell "22-12-26 10:17 AM" [ref=e174]
              - gridcell "ATCS" [ref=e176]
              - gridcell "High" [ref=e178]
              - gridcell "G S T ROAD" [ref=e180]
              - gridcell "Unassigned" [ref=e182]
              - gridcell [ref=e184]:
                - button "START" [ref=e186]
            - row [ref=e187] [cursor=pointer]:
              - gridcell "3" [ref=e188]
              - gridcell "ATCS49821851" [ref=e190]
              - gridcell "CONGESTION" [ref=e192]
              - gridcell "22-12-26 10:17 AM" [ref=e194]
              - gridcell "ATCS" [ref=e196]
              - gridcell "High" [ref=e198]
              - gridcell "AH45" [ref=e200]
              - gridcell "Unassigned" [ref=e202]
              - gridcell [ref=e204]:
                - button "START" [ref=e206]
            - row [ref=e207] [cursor=pointer]:
              - gridcell "4" [ref=e208]
              - gridcell "ATCS49821847" [ref=e210]
              - gridcell "CONGESTION" [ref=e212]
              - gridcell "22-12-26 10:17 AM" [ref=e214]
              - gridcell "ATCS" [ref=e216]
              - gridcell "High" [ref=e218]
              - gridcell "GANDHI IRWIN BRIDGE ROAD" [ref=e220]
              - gridcell "Unassigned" [ref=e222]
              - gridcell [ref=e224]:
                - button "START" [ref=e226]
            - row [ref=e227] [cursor=pointer]:
              - gridcell "5" [ref=e228]
              - gridcell "ATCS49821844" [ref=e230]
              - gridcell "CONGESTION" [ref=e232]
              - gridcell "22-12-26 10:17 AM" [ref=e234]
              - gridcell "ATCS" [ref=e236]
              - gridcell "High" [ref=e238]
              - gridcell "POLICE COMMISSIONER OFFICE ROAD" [ref=e240]
              - gridcell "Unassigned" [ref=e242]
              - gridcell [ref=e244]:
                - button "START" [ref=e246]
            - row [ref=e247] [cursor=pointer]:
              - gridcell "6" [ref=e248]
              - gridcell "ATCS49821841" [ref=e250]
              - gridcell "CONGESTION" [ref=e252]
              - gridcell "22-12-26 10:17 AM" [ref=e254]
              - gridcell "ATCS" [ref=e256]
              - gridcell "High" [ref=e258]
              - gridcell "RAMA STREET" [ref=e260]
              - gridcell "Unassigned" [ref=e262]
              - gridcell [ref=e264]:
                - button "START" [ref=e266]
            - row [ref=e267] [cursor=pointer]:
              - gridcell "7" [ref=e268]
              - gridcell "ATCS49821836" [ref=e270]
              - gridcell "CONGESTION" [ref=e272]
              - gridcell "22-12-26 10:17 AM" [ref=e274]
              - gridcell "ATCS" [ref=e276]
              - gridcell "High" [ref=e278]
              - gridcell "NEW AVADI ROAD" [ref=e280]
              - gridcell "Unassigned" [ref=e282]
              - gridcell [ref=e284]:
                - button "START" [ref=e286]
            - row [ref=e287] [cursor=pointer]:
              - gridcell "8" [ref=e288]
              - gridcell "ATCS49821829" [ref=e290]
              - gridcell "CONGESTION" [ref=e292]
              - gridcell "22-12-26 10:17 AM" [ref=e294]
              - gridcell "ATCS" [ref=e296]
              - gridcell "High" [ref=e298]
              - gridcell "AH45" [ref=e300]
              - gridcell "Unassigned" [ref=e302]
              - gridcell [ref=e304]:
                - button "START" [ref=e306]
            - row [ref=e307] [cursor=pointer]:
              - gridcell "9" [ref=e308]
              - gridcell "ATCS49821826" [ref=e310]
              - gridcell "CONGESTION" [ref=e312]
              - gridcell "22-12-26 10:17 AM" [ref=e314]
              - gridcell "ATCS" [ref=e316]
              - gridcell "High" [ref=e318]
              - gridcell "G S T ROAD" [ref=e320]
              - gridcell "Unassigned" [ref=e322]
              - gridcell [ref=e324]:
                - button "START" [ref=e326]
            - row [ref=e327] [cursor=pointer]:
              - gridcell "10" [ref=e328]
              - gridcell "ATCS49821822" [ref=e330]
              - gridcell "CONGESTION" [ref=e332]
              - gridcell "22-12-26 10:17 AM" [ref=e334]
              - gridcell "ATCS" [ref=e336]
              - gridcell "High" [ref=e338]
              - gridcell "12TH MAIN ROAD" [ref=e340]
              - gridcell "Unassigned" [ref=e342]
              - gridcell [ref=e344]:
                - button "START" [ref=e346]
            - row [ref=e347] [cursor=pointer]:
              - gridcell "11" [ref=e348]
              - gridcell "ATCS49821818" [ref=e350]
              - gridcell "CONGESTION" [ref=e352]
              - gridcell "22-12-26 10:17 AM" [ref=e354]
              - gridcell "ATCS" [ref=e356]
              - gridcell "High" [ref=e358]
              - gridcell "AH45" [ref=e360]
              - gridcell "Unassigned" [ref=e362]
              - gridcell [ref=e364]:
                - button "START" [ref=e366]
            - row [ref=e367] [cursor=pointer]:
              - gridcell "12" [ref=e368]
              - gridcell "ATCS49820753" [ref=e370]
              - gridcell "CONGESTION" [ref=e372]
              - gridcell "22-12-26 10:12 AM" [ref=e374]
              - gridcell "ATCS" [ref=e376]
              - gridcell "High" [ref=e378]
              - gridcell "G S T ROAD" [ref=e380]
              - gridcell "Unassigned" [ref=e382]
              - gridcell [ref=e384]:
                - button "START" [ref=e386]
            - row [ref=e387] [cursor=pointer]:
              - gridcell "13" [ref=e388]
              - gridcell "ATCS49820750" [ref=e390]
              - gridcell "CONGESTION" [ref=e392]
              - gridcell "22-12-26 10:12 AM" [ref=e394]
              - gridcell "ATCS" [ref=e396]
              - gridcell "High" [ref=e398]
              - gridcell "PARK ROAD" [ref=e400]
              - gridcell "Unassigned" [ref=e402]
              - gridcell [ref=e404]:
                - button "START" [ref=e406]
            - row [ref=e407] [cursor=pointer]:
              - gridcell "14" [ref=e408]
              - gridcell "ATCS49820748" [ref=e410]
              - gridcell "CONGESTION" [ref=e412]
              - gridcell "22-12-26 10:12 AM" [ref=e414]
              - gridcell "ATCS" [ref=e416]
              - gridcell "High" [ref=e418]
              - gridcell "GANDHI IRWIN BRIDGE ROAD" [ref=e420]
              - gridcell "Unassigned" [ref=e422]
              - gridcell [ref=e424]:
                - button "START" [ref=e426]
            - row [ref=e427] [cursor=pointer]:
              - gridcell "15" [ref=e428]
              - gridcell "ATCS49820744" [ref=e430]
              - gridcell "CONGESTION" [ref=e432]
              - gridcell "22-12-26 10:12 AM" [ref=e434]
              - gridcell "ATCS" [ref=e436]
              - gridcell "High" [ref=e438]
              - gridcell "POLICE COMMISSIONER OFFICE ROAD" [ref=e440]
              - gridcell "Unassigned" [ref=e442]
              - gridcell [ref=e444]:
                - button "START" [ref=e446]
            - row [ref=e447] [cursor=pointer]:
              - gridcell "16" [ref=e448]
              - gridcell "ATCS49820740" [ref=e450]
              - gridcell "CONGESTION" [ref=e452]
              - gridcell "22-12-26 10:12 AM" [ref=e454]
              - gridcell "ATCS" [ref=e456]
              - gridcell "High" [ref=e458]
              - gridcell "JAWAHARLAL NEHRU ROAD" [ref=e460]
              - gridcell "Unassigned" [ref=e462]
              - gridcell [ref=e464]:
                - button "START" [ref=e466]
            - row [ref=e467] [cursor=pointer]:
              - gridcell "17" [ref=e468]
              - gridcell "ATCS49820737" [ref=e470]
              - gridcell "CONGESTION" [ref=e472]
              - gridcell "22-12-26 10:12 AM" [ref=e474]
              - gridcell "ATCS" [ref=e476]
              - gridcell "High" [ref=e478]
              - gridcell "AH45" [ref=e480]
              - gridcell "Unassigned" [ref=e482]
              - gridcell [ref=e484]:
                - button "START" [ref=e486]
            - row [ref=e487] [cursor=pointer]:
              - gridcell "18" [ref=e488]
              - gridcell "ATCS49819501" [ref=e490]
              - gridcell "CONGESTION" [ref=e492]
              - gridcell "22-12-26 10:07 AM" [ref=e494]
              - gridcell "ATCS" [ref=e496]
              - gridcell "High" [ref=e498]
              - gridcell "PARK ROAD" [ref=e500]
              - gridcell "Unassigned" [ref=e502]
              - gridcell [ref=e504]:
                - button "START" [ref=e506]
            - row [ref=e507] [cursor=pointer]:
              - gridcell "19" [ref=e508]
              - gridcell "ATCS49819497" [ref=e510]
              - gridcell "CONGESTION" [ref=e512]
              - gridcell "22-12-26 10:07 AM" [ref=e514]
              - gridcell "ATCS" [ref=e516]
              - gridcell "High" [ref=e518]
              - gridcell "GANDHI IRWIN BRIDGE ROAD" [ref=e520]
              - gridcell "Unassigned" [ref=e522]
              - gridcell [ref=e524]:
                - button "START" [ref=e526]
            - row [ref=e527] [cursor=pointer]:
              - gridcell "20" [ref=e528]
              - gridcell "ATCS49819493" [ref=e530]
              - gridcell "CONGESTION" [ref=e532]
              - gridcell "22-12-26 10:07 AM" [ref=e534]
              - gridcell "ATCS" [ref=e536]
              - gridcell "High" [ref=e538]
              - gridcell "POLICE COMMISSIONER OFFICE ROAD" [ref=e540]
              - gridcell "Unassigned" [ref=e542]
              - gridcell [ref=e544]:
                - button "START" [ref=e546]
            - row [ref=e547] [cursor=pointer]:
              - gridcell "21" [ref=e548]
              - gridcell "ATCS49819489" [ref=e550]
              - gridcell "CONGESTION" [ref=e552]
              - gridcell "22-12-26 10:07 AM" [ref=e554]
              - gridcell "ATCS" [ref=e556]
              - gridcell "High" [ref=e558]
              - gridcell "SERVICE ROAD" [ref=e560]
              - gridcell "Unassigned" [ref=e562]
              - gridcell [ref=e564]:
                - button "START" [ref=e566]
            - row [ref=e567] [cursor=pointer]:
              - gridcell "22" [ref=e568]
              - gridcell "ATCS49819485" [ref=e570]
              - gridcell "CONGESTION" [ref=e572]
              - gridcell "22-12-26 10:07 AM" [ref=e574]
              - gridcell "ATCS" [ref=e576]
              - gridcell "High" [ref=e578]
              - gridcell "JAWAHARLAL NEHRU ROAD" [ref=e580]
              - gridcell "Unassigned" [ref=e582]
              - gridcell [ref=e584]:
                - button "START" [ref=e586]
            - row [ref=e587] [cursor=pointer]:
              - gridcell "23" [ref=e588]
              - gridcell "ATCS49819481" [ref=e590]
              - gridcell "CONGESTION" [ref=e592]
              - gridcell "22-12-26 10:07 AM" [ref=e594]
              - gridcell "ATCS" [ref=e596]
              - gridcell "High" [ref=e598]
              - gridcell "D G VAISHNAV COLLEGE ROAD" [ref=e600]
              - gridcell "Unassigned" [ref=e602]
              - gridcell [ref=e604]:
                - button "START" [ref=e606]
            - row [ref=e607] [cursor=pointer]:
              - gridcell "24" [ref=e608]
              - gridcell "ATCS49819477" [ref=e610]
              - gridcell "CONGESTION" [ref=e612]
              - gridcell "22-12-26 10:07 AM" [ref=e614]
              - gridcell "ATCS" [ref=e616]
              - gridcell "High" [ref=e618]
              - gridcell "AH45" [ref=e620]
              - gridcell "Unassigned" [ref=e622]
              - gridcell [ref=e624]:
                - button "START" [ref=e626]
            - row [ref=e627] [cursor=pointer]:
              - gridcell "25" [ref=e628]
              - gridcell "ATCS49818197" [ref=e630]
              - gridcell "CONGESTION" [ref=e632]
              - gridcell "22-12-26 10:02 AM" [ref=e634]
              - gridcell "ATCS" [ref=e636]
              - gridcell "High" [ref=e638]
              - gridcell "AH45" [ref=e640]
              - gridcell "Unassigned" [ref=e642]
              - gridcell [ref=e644]:
                - button "START" [ref=e646]
            - row [ref=e647] [cursor=pointer]:
              - gridcell "26" [ref=e648]
              - gridcell "ATCS49818193" [ref=e650]
              - gridcell "CONGESTION" [ref=e652]
              - gridcell "22-12-26 10:02 AM" [ref=e654]
              - gridcell "ATCS" [ref=e656]
              - gridcell "High" [ref=e658]
              - gridcell "GANDHI IRWIN BRIDGE ROAD" [ref=e660]
              - gridcell "Unassigned" [ref=e662]
              - gridcell [ref=e664]:
                - button "START" [ref=e666]
            - row [ref=e667] [cursor=pointer]:
              - gridcell "27" [ref=e668]
              - gridcell "ATCS49818188" [ref=e670]
              - gridcell "CONGESTION" [ref=e672]
              - gridcell "22-12-26 10:02 AM" [ref=e674]
              - gridcell "ATCS" [ref=e676]
              - gridcell "High" [ref=e678]
              - gridcell "POLICE COMMISSIONER OFFICE ROAD" [ref=e680]
              - gridcell "Unassigned" [ref=e682]
              - gridcell [ref=e684]:
                - button "START" [ref=e686]
            - row [ref=e687] [cursor=pointer]:
              - gridcell "28" [ref=e688]
              - gridcell "ATCS49818185" [ref=e690]
              - gridcell "CONGESTION" [ref=e692]
              - gridcell "22-12-26 10:02 AM" [ref=e694]
              - gridcell "ATCS" [ref=e696]
              - gridcell "High" [ref=e698]
              - gridcell "ANNA UNIVERSITY CAMPUS" [ref=e700]
              - gridcell "Unassigned" [ref=e702]
              - gridcell [ref=e704]:
                - button "START" [ref=e706]
            - row [ref=e707] [cursor=pointer]:
              - gridcell "29" [ref=e708]
              - gridcell "ATCS49818181" [ref=e710]
              - gridcell "CONGESTION" [ref=e712]
              - gridcell "22-12-26 10:02 AM" [ref=e714]
              - gridcell "ATCS" [ref=e716]
              - gridcell "High" [ref=e718]
              - gridcell "ANNA SALAI" [ref=e720]
              - gridcell "Unassigned" [ref=e722]
              - gridcell [ref=e724]:
                - button "START" [ref=e726]
            - row [ref=e727] [cursor=pointer]:
              - gridcell "30" [ref=e728]
              - gridcell "ATCS49818177" [ref=e730]
              - gridcell "CONGESTION" [ref=e732]
              - gridcell "22-12-26 10:02 AM" [ref=e734]
              - gridcell "ATCS" [ref=e736]
              - gridcell "High" [ref=e738]
              - gridcell "AH45" [ref=e740]
              - gridcell "Unassigned" [ref=e742]
              - gridcell [ref=e744]:
                - button "START" [ref=e746]
            - row [ref=e747] [cursor=pointer]:
              - gridcell "31" [ref=e748]
              - gridcell "ATCS49818173" [ref=e750]
              - gridcell "CONGESTION" [ref=e752]
              - gridcell "22-12-26 10:02 AM" [ref=e754]
              - gridcell "ATCS" [ref=e756]
              - gridcell "High" [ref=e758]
              - gridcell "G S T ROAD" [ref=e760]
              - gridcell "Unassigned" [ref=e762]
              - gridcell [ref=e764]:
                - button "START" [ref=e766]
            - row [ref=e767] [cursor=pointer]:
              - gridcell "32" [ref=e768]
              - gridcell "ATCS49818169" [ref=e770]
              - gridcell "CONGESTION" [ref=e772]
              - gridcell "22-12-26 10:02 AM" [ref=e774]
              - gridcell "ATCS" [ref=e776]
              - gridcell "High" [ref=e778]
              - gridcell "JAWAHARLAL NEHRU ROAD" [ref=e780]
              - gridcell "Unassigned" [ref=e782]
              - gridcell [ref=e784]:
                - button "START" [ref=e786]
            - row [ref=e787] [cursor=pointer]:
              - gridcell "33" [ref=e788]
              - gridcell "ATCS49818167" [ref=e790]
              - gridcell "CONGESTION" [ref=e792]
              - gridcell "22-12-26 10:02 AM" [ref=e794]
              - gridcell "ATCS" [ref=e796]
              - gridcell "High" [ref=e798]
              - gridcell "AH45" [ref=e800]
              - gridcell "Unassigned" [ref=e802]
              - gridcell [ref=e804]:
                - button "START" [ref=e806]
            - row [ref=e807] [cursor=pointer]:
              - gridcell "34" [ref=e808]
              - gridcell "ATCS49818163" [ref=e810]
              - gridcell "CONGESTION" [ref=e812]
              - gridcell "22-12-26 10:02 AM" [ref=e814]
              - gridcell "ATCS" [ref=e816]
              - gridcell "High" [ref=e818]
              - gridcell "AH45" [ref=e820]
              - gridcell "Unassigned" [ref=e822]
              - gridcell [ref=e824]:
                - button "START" [ref=e826]
            - row [ref=e827] [cursor=pointer]:
              - gridcell "35" [ref=e828]
              - gridcell "ATCS49816752" [ref=e830]
              - gridcell "CONGESTION" [ref=e832]
              - gridcell "22-12-26 09:57 AM" [ref=e834]
              - gridcell "ATCS" [ref=e836]
              - gridcell "High" [ref=e838]
              - gridcell "AH45" [ref=e840]
              - gridcell "Unassigned" [ref=e842]
              - gridcell [ref=e844]:
                - button "START" [ref=e846]
            - row [ref=e847] [cursor=pointer]:
              - gridcell "36" [ref=e848]
              - gridcell "ATCS49816748" [ref=e850]
              - gridcell "CONGESTION" [ref=e852]
              - gridcell "22-12-26 09:57 AM" [ref=e854]
              - gridcell "ATCS" [ref=e856]
              - gridcell "High" [ref=e858]
              - gridcell "GANDHI IRWIN BRIDGE ROAD" [ref=e860]
              - gridcell "Unassigned" [ref=e862]
              - gridcell [ref=e864]:
                - button "START" [ref=e866]
            - row [ref=e867] [cursor=pointer]:
              - gridcell "37" [ref=e868]
              - gridcell "ATCS49816744" [ref=e870]
              - gridcell "CONGESTION" [ref=e872]
              - gridcell "22-12-26 09:57 AM" [ref=e874]
              - gridcell "ATCS" [ref=e876]
              - gridcell "High" [ref=e878]
              - gridcell "POLICE COMMISSIONER OFFICE ROAD" [ref=e880]
              - gridcell "Unassigned" [ref=e882]
              - gridcell [ref=e884]:
                - button "START" [ref=e886]
            - row [ref=e887] [cursor=pointer]:
              - gridcell "38" [ref=e888]
              - gridcell "ATCS49816740" [ref=e890]
              - gridcell "CONGESTION" [ref=e892]
              - gridcell "22-12-26 09:57 AM" [ref=e894]
              - gridcell "ATCS" [ref=e896]
              - gridcell "High" [ref=e898]
              - gridcell "ANNA UNIVERSITY CAMPUS" [ref=e900]
              - gridcell "Unassigned" [ref=e902]
              - gridcell [ref=e904]:
                - button "START" [ref=e906]
            - row [ref=e907] [cursor=pointer]:
              - gridcell "39" [ref=e908]
              - gridcell "ATCS49816736" [ref=e910]
              - gridcell "CONGESTION" [ref=e912]
              - gridcell "22-12-26 09:57 AM" [ref=e914]
              - gridcell "ATCS" [ref=e916]
              - gridcell "High" [ref=e918]
              - gridcell "EGMORE" [ref=e920]
              - gridcell "Unassigned" [ref=e922]
              - gridcell [ref=e924]:
                - button "START" [ref=e926]
            - row [ref=e927] [cursor=pointer]:
              - gridcell "40" [ref=e928]
              - gridcell "ATCS49816732" [ref=e930]
              - gridcell "CONGESTION" [ref=e932]
              - gridcell "22-12-26 09:57 AM" [ref=e934]
              - gridcell "ATCS" [ref=e936]
              - gridcell "High" [ref=e938]
              - gridcell "ANNA SALAI" [ref=e940]
              - gridcell "Unassigned" [ref=e942]
              - gridcell [ref=e944]:
                - button "START" [ref=e946]
            - row [ref=e947] [cursor=pointer]:
              - gridcell "41" [ref=e948]
              - gridcell "ATCS49816728" [ref=e950]
              - gridcell "CONGESTION" [ref=e952]
              - gridcell "22-12-26 09:57 AM" [ref=e954]
              - gridcell "ATCS" [ref=e956]
              - gridcell "High" [ref=e958]
              - gridcell "AH45" [ref=e960]
              - gridcell "Unassigned" [ref=e962]
              - gridcell [ref=e964]:
                - button "START" [ref=e966]
            - row [ref=e967] [cursor=pointer]:
              - gridcell "42" [ref=e968]
              - gridcell "ATCS49816725" [ref=e970]
              - gridcell "CONGESTION" [ref=e972]
              - gridcell "22-12-26 09:57 AM" [ref=e974]
              - gridcell "ATCS" [ref=e976]
              - gridcell "High" [ref=e978]
              - gridcell "G S T ROAD" [ref=e980]
              - gridcell "Unassigned" [ref=e982]
              - gridcell [ref=e984]:
                - button "START" [ref=e986]
            - row [ref=e987] [cursor=pointer]:
              - gridcell "43" [ref=e988]
              - gridcell "ATCS49816720" [ref=e990]
              - gridcell "CONGESTION" [ref=e992]
              - gridcell "22-12-26 09:57 AM" [ref=e994]
              - gridcell "ATCS" [ref=e996]
              - gridcell "High" [ref=e998]
              - gridcell "JAWAHARLAL NEHRU ROAD" [ref=e1000]
              - gridcell "Unassigned" [ref=e1002]
              - gridcell [ref=e1004]:
                - button "START" [ref=e1006]
            - row [ref=e1007] [cursor=pointer]:
              - gridcell "44" [ref=e1008]
              - gridcell "ATCS49816716" [ref=e1010]
              - gridcell "CONGESTION" [ref=e1012]
              - gridcell "22-12-26 09:57 AM" [ref=e1014]
              - gridcell "ATCS" [ref=e1016]
              - gridcell "High" [ref=e1018]
              - gridcell "AH45" [ref=e1020]
              - gridcell "Unassigned" [ref=e1022]
              - gridcell [ref=e1024]:
                - button "START" [ref=e1026]
            - row [ref=e1027] [cursor=pointer]:
              - gridcell "45" [ref=e1028]
              - gridcell "ATCS49816712" [ref=e1030]
              - gridcell "CONGESTION" [ref=e1032]
              - gridcell "22-12-26 09:57 AM" [ref=e1034]
              - gridcell "ATCS" [ref=e1036]
              - gridcell "High" [ref=e1038]
              - gridcell "AH45" [ref=e1040]
              - gridcell "Unassigned" [ref=e1042]
              - gridcell [ref=e1044]:
                - button "START" [ref=e1046]
            - row [ref=e1047] [cursor=pointer]:
              - gridcell "46" [ref=e1048]
              - gridcell "ATCS49815717" [ref=e1050]
              - gridcell "CONGESTION" [ref=e1052]
              - gridcell "22-12-26 09:52 AM" [ref=e1054]
              - gridcell "ATCS" [ref=e1056]
              - gridcell "High" [ref=e1058]
              - gridcell "GANDHI IRWIN BRIDGE ROAD" [ref=e1060]
              - gridcell "Unassigned" [ref=e1062]
              - gridcell [ref=e1064]:
                - button "START" [ref=e1066]
            - row [ref=e1067] [cursor=pointer]:
              - gridcell "47" [ref=e1068]
              - gridcell "ATCS49815713" [ref=e1070]
              - gridcell "CONGESTION" [ref=e1072]
              - gridcell "22-12-26 09:52 AM" [ref=e1074]
              - gridcell "ATCS" [ref=e1076]
              - gridcell "High" [ref=e1078]
              - gridcell "POLICE COMMISSIONER OFFICE ROAD" [ref=e1080]
              - gridcell "Unassigned" [ref=e1082]
              - gridcell [ref=e1084]:
                - button "START" [ref=e1086]
            - row [ref=e1087] [cursor=pointer]:
              - gridcell "48" [ref=e1088]
              - gridcell "ATCS49815710" [ref=e1090]
              - gridcell "CONGESTION" [ref=e1092]
              - gridcell "22-12-26 09:52 AM" [ref=e1094]
              - gridcell "ATCS" [ref=e1096]
              - gridcell "High" [ref=e1098]
              - gridcell "AH45" [ref=e1100]
              - gridcell "Unassigned" [ref=e1102]
              - gridcell [ref=e1104]:
                - button "START" [ref=e1106]
            - row [ref=e1107] [cursor=pointer]:
              - gridcell "49" [ref=e1108]
              - gridcell "ATCS49815706" [ref=e1110]
              - gridcell "CONGESTION" [ref=e1112]
              - gridcell "22-12-26 09:52 AM" [ref=e1114]
              - gridcell "ATCS" [ref=e1116]
              - gridcell "High" [ref=e1118]
              - gridcell "ANNA SALAI" [ref=e1120]
              - gridcell "Unassigned" [ref=e1122]
              - gridcell [ref=e1124]:
                - button "START" [ref=e1126]
            - row [ref=e1127] [cursor=pointer]:
              - gridcell "50" [ref=e1128]
              - gridcell "ATCS49815702" [ref=e1130]
              - gridcell "CONGESTION" [ref=e1132]
              - gridcell "22-12-26 09:52 AM" [ref=e1134]
              - gridcell "ATCS" [ref=e1136]
              - gridcell "High" [ref=e1138]
              - gridcell "AH45" [ref=e1140]
              - gridcell "Unassigned" [ref=e1142]
              - gridcell [ref=e1144]:
                - button "START" [ref=e1146]
        - table [ref=e1147]:
          - rowgroup [ref=e1148]:
            - row [ref=e1149]:
              - cell [ref=e1150]:
                - generic [ref=e1153]:
                  - paragraph [ref=e1154]: 1-50 of 2270
                  - generic [ref=e1155]:
                    - button "Previous Page" [disabled]
                    - button "Next Page" [ref=e1156] [cursor=pointer]
      - generic [ref=e1161]:
        - progressbar [ref=e1162]
        - progressbar [ref=e1165]
        - img "Logo" [ref=e1168]
```

# Test source

```ts
  1  | import { expect, Locator, Page } from '@playwright/test';
  2  | import { gotoWithRetry } from '../utils/navigation';
  3  | 
  4  | const DASHBOARD_ROUTE = '/live-maps-itms';
  5  | 
  6  | export class IncidentManagementPage {
  7  |     readonly page: Page;
  8  |     readonly baseUrl: string;
  9  |     readonly menuButton: Locator;
  10 |     readonly incidentManagementMenuItem: Locator;
  11 |     readonly incidentOverviewHeading: Locator;
  12 |     readonly searchInput: Locator;
  13 |     readonly filterTableButton: Locator;
  14 |     readonly viewColumnButton: Locator;
  15 |     readonly resetButton: Locator;
  16 |     readonly closeDetailButton: Locator;
  17 |     readonly activityLogsTab: Locator;
  18 |     readonly similarIncidentsTab: Locator;
  19 |     readonly sopStepsTab: Locator;
  20 | 
  21 |     constructor(page: Page) {
  22 |         this.page = page;
  23 |         this.baseUrl = process.env.ITMS_BASE_URL ?? 'https://itms.gctp.in';
  24 |         this.menuButton = page.getByRole('button', { name: /menu|navigation|toggle drawer/i }).first();
  25 |         this.incidentManagementMenuItem = page.getByRole('button', { name: 'Incident Management', exact: true }).or(page.getByText('Incident Management', { exact: true }));
  26 |         this.incidentOverviewHeading = page.getByText('Incidents Overview', { exact: false }).or(page.getByRole('heading', { name: 'Incident Management' }));
  27 |         this.searchInput = page.getByPlaceholder('Search', { exact: false }).or(page.getByRole('textbox', { name: 'Search' }));
  28 |         this.filterTableButton = page.getByRole('button', { name: /filter table|filter/i });
  29 |         this.viewColumnButton = page.getByRole('button', { name: /view column|columns/i });
  30 |         this.resetButton = page.getByRole('button', { name: 'Reset', exact: true });
  31 |         this.closeDetailButton = page.getByRole('button', { name: 'CLOSE', exact: true }).or(page.getByRole('button', { name: 'Close', exact: true }));
  32 |         this.activityLogsTab = page.getByRole('tab', { name: 'Activity logs', exact: true }).or(page.getByText('Activity logs', { exact: true }));
  33 |         this.similarIncidentsTab = page.getByRole('tab', { name: 'Similar Incidents', exact: true }).or(page.getByText('Similar Incidents', { exact: true }));
  34 |         this.sopStepsTab = page.getByRole('tab', { name: 'SOP', exact: true }).or(page.getByText('SOP Steps', { exact: false }));
  35 |     }
  36 | 
  37 |     async goto(): Promise<void> {
  38 |         await gotoWithRetry(this.page, new URL(DASHBOARD_ROUTE, this.baseUrl).toString());
  39 |     }
  40 | 
  41 |     async navigateToIncidentManagement(): Promise<void> {
  42 |         const menuBtn = this.page.getByRole('button', { name: /menu|navigation/i }).first();
  43 |         if (await menuBtn.isVisible().catch(() => false)) {
  44 |             await menuBtn.click();
  45 |         }
  46 |         await this.page.getByText('Incident Management', { exact: true }).first().click();
  47 |     }
  48 | 
  49 |     async expectOverviewVisible(): Promise<void> {
> 50 |         await expect(this.page.getByText('Incidents Overview', { exact: false })).toBeVisible({ timeout: 20_000 });
     |                                                                                   ^ Error: expect(locator).toBeVisible() failed
  51 |     }
  52 | 
  53 |     async searchIncident(keyword: string): Promise<void> {
  54 |         const searchBtn = this.page.getByRole('button', { name: 'Search', exact: true });
  55 |         if (await searchBtn.isVisible().catch(() => false)) {
  56 |             await searchBtn.click();
  57 |         }
  58 |         await this.searchInput.fill(keyword);
  59 |         await this.page.keyboard.press('Enter');
  60 |     }
  61 | 
  62 |     async selectFirstValidIncident(): Promise<boolean> {
  63 |         const rows = this.page.getByRole('row');
  64 |         const count = await rows.count();
  65 |         for (let i = 1; i < Math.min(count, 5); i++) {
  66 |             const row = rows.nth(i);
  67 |             if (await row.isVisible().catch(() => false)) {
  68 |                 await row.click();
  69 |                 return true;
  70 |             }
  71 |         }
  72 |         const incidentCards = this.page.getByText(/INC-|ACCIDENT|CONGESTION/i);
  73 |         if (await incidentCards.first().isVisible().catch(() => false)) {
  74 |             await incidentCards.first().click();
  75 |             return true;
  76 |         }
  77 |         return false;
  78 |     }
  79 | }
  80 | 
```