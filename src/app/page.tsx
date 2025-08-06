import { Client } from "./client";
import { Suspense } from "react";
import { connection } from "next/server";

export default function Home() {
  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Client />
      </Suspense>
      <Dynamic />
    </>
  );
}

async function Dynamic() {
  await connection();
  return null;
}
