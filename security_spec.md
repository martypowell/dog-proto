# Flanagan Springs Kennel — Firestore Security Specification

## 1. Data Invariants

1. **Public Catalog Read / Breeder-Only Write**: `/setters/{setterId}` and `/litters/{litterId}` are publicly readable showcase records. Only verified breeder administrators (`isAdmin()`) may create, update, or delete them.
2. **Applicant PII Isolation**: `/applications/{applicationId}` contains prospective owner contact and household PII. Only the owning authenticated user (`resource.data.applicantUid == request.auth.uid`) or a verified breeder administrator (`isAdmin()`) may `get` or `list` an application.
3. **Identity & Initial State Enforcement**: On application creation, `applicantUid` must strictly equal `request.auth.uid`, `request.auth.token.email_verified` must be `true`, `status` must start at `'Submitted'`, `breederNotes` must be `''`, and `createdAt` and `updatedAt` must equal `request.time`.
4. **Litter Reference Integrity**: On application creation, `preferredLitterId` must either be `'general-waitlist'` or point to an existing `/litters/{preferredLitterId}` document.
5. **Immutable Audit Fields & Terminal Status Locking**: `applicantUid` and `createdAt` are immutable across updates. Applicants may only update household preference fields while `status == 'Submitted'`. Once a breeder transitions the application to `'Under Review'`, `'Waitlist Confirmed'`, `'Matched'`, or `'Archived'`, only an admin may modify it.
6. **Privilege Escalation Prevention**: `/admins/{uid}` is never client-writable; admin status is verified strictly via `/admins/{uid}` existence or the verified runtime owner email (`jpowel25@gmail.com` with `email_verified == true`).

## 2. The "Dirty Dozen" Adversarial Payloads

1. **Identity Spoofing on Create**: Creating `/applications/app-1` with `applicantUid: "other-user-uid"` while signed in as `user-a` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Creating `/applications/app-1` when `request.auth.token.email_verified == false` -> `PERMISSION_DENIED`.
3. **Self-Confirmed Waitlist Status**: Creating `/applications/app-1` with `status: "Waitlist Confirmed"` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection**: Creating `/applications/app-1` with an extra key `isPriority: true` -> `PERMISSION_DENIED`.
5. **Pre-Injected Breeder Notes**: Creating `/applications/app-1` with `breederNotes: "Approved by Brock"` -> `PERMISSION_DENIED`.
6. **Forged Timestamp**: Creating `/applications/app-1` with a backdated `createdAt` not equal to `request.time` -> `PERMISSION_DENIED`.
7. **Orphaned Litter Reference**: Creating `/applications/app-1` with `preferredLitterId: "nonexistent-litter-99"` -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Creating `/applications/invalid$id!with*spaces` or a >128 char doc ID -> `PERMISSION_DENIED`.
9. **Resource Exhaustion (1MB String)**: Updating `experienceNotes` with a 5,000-character string exceeding the 1,200-char limit -> `PERMISSION_DENIED`.
10. **PII Cross-User Read / Blanket List**: Signed-in `user-b` calling `get` on `user-a`'s `/applications/app-1` or calling an unscoped `list` on `/applications` -> `PERMISSION_DENIED`.
11. **Applicant Status Tampering**: Owning applicant attempting to `update` `status` from `'Submitted'` to `'Matched'` or editing `breederNotes` -> `PERMISSION_DENIED`.
12. **Admin Privilege Escalation**: Signed-in non-admin attempting to write `/admins/{myUid}` or create/edit `/litters/litter-1` -> `PERMISSION_DENIED`.
