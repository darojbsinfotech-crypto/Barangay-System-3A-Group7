# Barangay Management System (UI Prototype)

**Student name(s):** _Barnaja, Daro, De Leon, Guia, Ruiz  **Section:** _3A_  **Course:** BSIT

> All data is fictional and all actions are simulated. Nothing is saved to a server or to localStorage.

## How to run
1. **VS Code + Live Server:** open the `barangay-prototype` folder, install the *Live Server* extension, right-click `index.html`, choose **Open with Live Server**.
2. **Or** double-click `index.html`.

Data is kept in memory and carried between pages (so a request made in the Resident Portal shows in the Staff Panel). Reloading a page or returning to `index.html` resets everything.

## Folder structure
```
barangay-prototype/
  index.html  staff.html  resident.html  README.md
  css/styles.css
  js/data.js      (fictional sample data)
  js/state.js     (state, modals, forms, toasts)
  js/staff.js     (staff panel)
  js/resident.js  (resident portal)
```

## Requirements checklist
| # | Functional requirement | Where |
|---|---|---|
| 1 | Resident records (add/view/edit/delete/search/filter) | staff.html > Residents |
| 2 | Certificate requests + confirmation + tracking | resident.html > Request a Certificate, My Requests |
| 3 | Approval workflow (Pending > Processing > Approved/Rejected > Released) | staff.html > Certificate Requests |
| 4 | Blotter / complaints | staff.html > Blotter/Complaints; resident.html > Report a Complaint |
| 5 | Announcements | staff.html > Announcements; resident.html > Announcements |
| 6 | Officials directory | staff.html > Officials; resident.html > Barangay Officials |
| 7 | Reports and dashboard | staff.html > Dashboard, Reports |
| 8 | Admin/Staff and Resident roles | index.html, staff.html, resident.html |


