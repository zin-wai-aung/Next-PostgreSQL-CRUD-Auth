import { stackServerApp } from "@/src/stack/server";
import { StackHandler } from "@stackframe/stack";

export default function Handler(props: unknown) {
  return <StackHandler fullPage app={stackServerApp} routeProps={props} />;
}
