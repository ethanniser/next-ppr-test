"use client";

import { Rx, useRxValue } from "@effect-rx/rx-react";
import { Effect } from "effect";

const a = Rx.make(
  Effect.gen(function* () {
    yield* Effect.log("Hello");
    yield* Effect.sleep("1 second");
    yield* Effect.log("World");
    return 1;
  })
).pipe(Rx.withServerValueInitial);

export function Client() {
  // const value = useRxSuspense(a).value;
  const value = useRxValue(a);
  return <div>{JSON.stringify(value, null, 2)}</div>;
}
