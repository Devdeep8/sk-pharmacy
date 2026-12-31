# Uttar Pradesh retail pharmacy · Publication checklist

Reviewed 31 December 2026 for an independent retail pharmacy. This is a developer handover, not an inspection certificate. The current export is a client preview with fictional records.

## Source and scope

The [UP government release of 24 November 2026, page 2](https://information.up.gov.in/admin/UploadDocument/OtherPress/compressed_3c9436ef-2fba-4503-9d72-81340ec9eba5.pdf#page=2) describes the FSDA order of 1 October 2026. Its inspection campaign concerned hospital pharmacies. The same release describes the website disclosures for all pharmacies and a separate price rule for certain hospital pharmacies. Before going live, obtain the operative order and confirm subsequent amendments, local formats and inspection requirements with the district drug inspector. This review used the government summary and did not independently verify a signed copy of the full order.

| Requirement described by UP | Implementation | Owner action |
| --- | --- | --- |
| Public website with the pharmacy name, licence numbers, licence holder and licensed premises address | Homepage and /pharmacy/ | Match every entry to current retail licences. Publish on a public URL without a login. |
| Appointed pharmacist's name, registration number and photograph | /pharmacy/ and homepage | Verify the current appointment and registration. Supply an authorised portrait. The preview icon is insufficient. |
| Regular website updates and weekly stock disclosure | Dated /stock/ list of names, packs and quantities with search and category filters | Reconcile the complete physical inventory, update once a week and redeploy. Confirm required columns and cut-off day locally. |
| Prominent counter display of the website address and access through an app or QR code | Live /counter/ print view includes the address and a locally generated QR | Print it, post it prominently at the counter, and test it with a phone on mobile data. |
| Prominent display of manufacturer or importer price lists at the premises | Physical task | Maintain current, accessible lists at the shop. The website does not replace them. |
| PTR and PTC disclosures for specified hospital or inpatient pharmacies where buyers lack practical alternatives | Outside this independent retail configuration | Reassess if the shop operates in a hospital or supplies inpatients under those conditions. |

The site provides information and stock enquiries. It does not dispense medicines, receive prescription uploads, take payments or arrange delivery. Check shop licensing and dispensing obligations separately with the local authority. See the [UP drug sale licence process](https://niveshmitra.up.nic.in/Documents/Dept_Process_Flow/DPF_44.pdf) and [CDSCO notifications](https://cdsco.gov.in/opencms/opencms/en/Notifications/Gazette-Notifications). Do not infer permission for online sales or delivery from a website disclosure order.

## Replace the sample records

1. Use Node 24. In [shop.ts](shop.ts) replace the sample store details and confirm contact numbers. The stock array here contains category labels only. Keep specialities empty for this branch.
2. In [disclosure.ts](disclosure.ts) enter the licence holder, all licence numbers, pharmacist details and the final public HTTPS homepage URL. Place the approved photograph directly inside public and set photo to a path such as `/pharmacist.webp`. Use a portrait without private identifiers. Do not upload scans containing extra personal information.
3. Set stockDate to the physical count date in YYYY-MM-DD format. Populate the inventory array inside the disclosure object with the complete stock list. The separate sample block only runs when sample is true. For each item enter name including strength where relevant, category matching shop.ts, pack description and non-negative whole pack quantity. Use separate rows for different pack sizes. Never include patient, prescription or purchase history data.
4. Set sample to false. Run `npm run check:live`, then `npm run build`. The live check intentionally fails in preview mode. The prebuild script checks basic fields, local photo existence, URL and stock age. It cannot verify a licence, identity, the truth of a stock count or a working public URL.
5. Inspect the export, publish out/ to the verified URL, and check /pharmacy/, /stock/ and /counter/ on a phone. Print the counter sign and confirm it opens the correct public branch. Do not publish a sample build as official records.

## Weekly operation

Assign a staff member to reconcile stock, change the items and stock date together, run the live check and rebuild, redeploy and confirm the published date. Keep a dated internal record of that check. The build rejects dates seven or more calendar days old in India as a project safeguard. There is no scheduled sync or automatic expiry on the static host. Update changed licensing and staffing information promptly.

The search page only prepares a draft in preview. In live mode with a number configured, the customer must confirm before opening a WhatsApp URL containing the typed enquiry. Review third-party data handling and the actual host's privacy practices before enabling live contact. Do not use the stock form for prescriptions.
