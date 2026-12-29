import type { Metadata } from "next";
import { LegalDocument, LegalSection } from "@/components/legal/LegalDocument";

export const metadata: Metadata = {
  title: "About Tabr",
  description:
    "What Tabr is, who runs it, the services it provides, and how it moves real money between users.",
};

export default function AboutPage() {
  return (
    <LegalDocument title="About Tabr">
      <LegalSection title="What Tabr Is">
        <p>
          Tabr is a group expense and payments app built for friends and
          groups in Nigeria. It helps people split shared costs, track who
          owes what, and settle balances directly inside the app, backed by
          real money movement rather than just a shared spreadsheet.
        </p>
      </LegalSection>

      <LegalSection title="Our Services">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Expense tracking and splitting:</strong> groups log
            shared costs — meals, trips, rent, recurring bills — and split
            them by however many ways make sense for that expense.
          </li>
          <li>
            <strong>Debt simplification:</strong> a built-in engine reduces a
            group&apos;s tangle of individual debts down to the smallest
            possible set of payments needed to clear everyone&apos;s balance.
          </li>
          <li>
            <strong>Deposits:</strong> each user can fund their Tabr balance
            by bank transfer into a dedicated virtual account issued in their
            name.
          </li>
          <li>
            <strong>Withdrawals:</strong> users can withdraw their Tabr
            balance back out to their own personal bank account on demand.
          </li>
          <li>
            <strong>Settlement:</strong> balances between users are cleared
            directly inside the app, through Tabr&apos;s own ledger and real
            payment rails — not just recorded as having happened elsewhere.
          </li>
          <li>
            <strong>Place discovery:</strong> groups can find places to go
            based on location, category, and budget, alongside crowdsourced
            ratings and average spend from the group&apos;s own past
            outings.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="The Company">
        <p>
          Tabr is operated by <strong>TABR LTD</strong>, a private company
          limited by shares, incorporated in Nigeria under the Companies and
          Allied Matters Act 2020.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>RC Number: 9911119</li>
          <li>Incorporated: 5 October 2026</li>
          <li>
            Registered address: No. 7, Gashash Road, Barnawa, Kaduna State,
            Nigeria
          </li>
          <li>Tax Identification Number: 2621894623736</li>
        </ul>
      </LegalSection>

      <LegalSection title="How Settlement Works">
        <p>
          When a user settles a balance with someone else in Tabr, that
          payment is processed through Tabr&apos;s own ledger and real
          payment rails — it is not just a record of a transfer that
          happened somewhere else. Two settlement paths exist:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Same-currency (NGN-to-NGN):</strong> funds move directly
            between the two users&apos; Tabr balances.
          </li>
          <li>
            <strong>Cross-currency:</strong> for cross-border settlement,
            Tabr uses its own treasury on the Celo and Stellar networks to
            deliver value directly to a recipient&apos;s wallet.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How We Process Payments">
        <p>
          Tabr is not a bank and does not hold a banking or payment service
          license itself. For the parts of the product that touch real NGN
          bank rails — issuing each user a dedicated virtual account (NUBAN)
          for deposits, and sending disbursements out to users&apos; personal
          bank accounts for withdrawals — Tabr integrates with a licensed
          Nigerian payment service provider, regulated by the Central Bank of
          Nigeria, which processes that movement of funds on Tabr&apos;s
          behalf.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about Tabr or this integration? Reach us at{" "}
          <a
            href="mailto:tabr.info@gmail.com"
            className="text-[#F8F8FF] underline underline-offset-2"
          >
            tabr.info@gmail.com
          </a>
          .
        </p>
      </LegalSection>
    </LegalDocument>
  );
}
