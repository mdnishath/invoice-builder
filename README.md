# Invoice Builder

A modern, fast, and feature-rich invoice builder application built with **Next.js**, **React**, and **TypeScript**.

## Features

- **Company Management**: Save and manage multiple company profiles, including logos, addresses, and legal details.
- **Customer Management**: Save your clients' information for quick reuse.
- **Dynamic Line Items**: Easily add, edit, and remove invoice line items. Automatically calculates HT, TVA, and TTC.
- **Custom Logos**: Upload and persist custom logos (e.g., RGE QualiPV, Company Logo) that will appear on the generated invoice.
- **PDF Generation**: Generate beautiful, professional PDF invoices directly from the browser.
- **Local Storage Integration**: All your data (companies, customers, logos) is securely saved in your browser's local storage so you never lose your work.

## Getting Started

### Prerequisites

Ensure you have Node.js installed on your machine.

### Installation

1. Clone this repository (or download the source code).
2. Install dependencies:

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running the Development Server

Start the application locally:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Technologies Used

- **Framework**: Next.js (App Router)
- **Library**: React
- **Language**: TypeScript
- **Styling**: Vanilla CSS (CSS-in-JS & globals.css)

## License

This project is licensed under the MIT License.
