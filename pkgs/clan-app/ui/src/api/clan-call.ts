import { API } from "@/api/API";

type Methods = keyof API;
interface Header {
  logging?: { group_path: string[] };
  op_key?: string;
}
type Body<Method extends Methods> = API[Method]["arguments"];
type Response<Method extends Methods> = API[Method]["return"];
async function call<Method extends Methods>(
  method: Method,
  body?: Body<Method>,
  header?: Header,
): Promise<Response<Method>> {
  const fn = (
    window as unknown as Record<
      Method,
      (args: { body?: Body<Method>; header?: Header }) => Promise<{
        body: Response<Method>;
        header: Record<string, unknown>;
      }>
    >
  )[method];
  if (typeof fn != "function") {
    throw new Error(`Cannot call clan non-existant method: ${method}`);
  }

  const res = await fn({
    body,
    header: {
      ...header,
      op_key: header?.op_key || window.crypto.randomUUID(),
    },
  });

  if (res.body.status == "error") {
    const err = res.body.errors[0];
    throw new Error(`${err.message}: ${err.description}`);
  }
  return res.body;
}

// TODO: allow users to select a template
export async function createClan({
  name,
  path,
  description,
}: {
  name: string;
  path: string;
  description: string;
}) {
  await call("create_clan", {
    opts: {
      dest: path,
      template: "minimal",
      initial: {
        name,
        description,
      },
    },
  });

  await call("create_service_instance", {
    flake: {
      identifier: path,
    },
    module_ref: {
      name: "admin",
      input: "clan-core",
    },
    roles: {
      default: {
        tags: {
          all: {},
        },
      },
    },
  });

  await call("create_secrets_user", {
    flake_dir: path,
  });
}
