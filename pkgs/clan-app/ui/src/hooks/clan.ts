import { callApi } from "@/src/hooks/api";
import { addClanURI, setActiveClanURI } from "@/src/stores/clan";
import { Params, Navigator } from "@solidjs/router";

export const selectClanFolder = async () => {
  const req = callApi("open_file", { file_request: { mode: "select_folder" } });
  const res = await req.result;

  if (res.status === "error") {
    throw new Error(res.errors[0].message);
  }

  if (res.status === "success" && res.data) {
    const [uri] = res.data;
    addClanURI(uri);
    setActiveClanURI(uri);
    return uri;
  }

  throw new Error("Illegal state exception");
};

export const navigateToClan = (navigate: Navigator, uri: string) => {
  navigate("/clan/" + encodeURIComponent(uri));
};

export const clanURIParam = (params: Params) => {
  return decodeURIComponent(params.clanURI);
};
