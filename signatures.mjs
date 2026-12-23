// Writes the parameters of well-known C libraries into signatures/, from the
// headers of Ubuntu 24.04 packages. Clover shows them in the editor for
// libraries that it cannot compile itself. Run it on Ubuntu 24.04 with Clang:
//   apt-get install clang
//   node signatures.mjs <new folder for the packages>
// Then run update.mjs. Only names and types are kept, no code from a header.
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { gunzipSync } from "node:zlib";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";

const root = resolve(process.argv[2] ?? "packages");
const run = (command, args, options) =>
  execFileSync(command, args, {
    encoding: "utf8",
    maxBuffer: 1 << 28,
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  });

const words = (text) => text.trim().split(/\s+/);
// headers: what a program includes. A name that ends in / is a whole folder.
// extra: headers to read as well, when the first ones do not include them.
// uses: other entries whose functions its headers bring along.
// manual: a GNU manual that names the parameters its header leaves out.
const libraries = {
  posix: {
    packages: "libc6-dev linux-libc-dev",
    headers: `aio.h arpa/inet.h dirent.h dlfcn.h err.h fcntl.h fnmatch.h ftw.h
      getopt.h glob.h grp.h iconv.h ifaddrs.h langinfo.h libgen.h malloc.h
      mqueue.h net/if.h netdb.h netinet/in.h netinet/tcp.h poll.h pthread.h
      pwd.h regex.h sched.h search.h semaphore.h signal.h spawn.h strings.h
      sys/epoll.h sys/eventfd.h sys/file.h sys/inotify.h sys/ioctl.h sys/ipc.h
      sys/mman.h sys/msg.h sys/resource.h sys/select.h sys/sem.h sys/shm.h
      sys/socket.h sys/stat.h sys/statvfs.h sys/time.h sys/times.h
      sys/types.h sys/uio.h sys/un.h sys/utsname.h sys/wait.h syslog.h
      termios.h threads.h ucontext.h unistd.h utime.h wordexp.h`,
  },
  gmp: { packages: "libgmp-dev gmp-doc", headers: "gmp.h", manual: "gmp" },
  mpfr: {
    packages: "libmpfr-dev libmpfr-doc",
    headers: "mpfr.h",
    uses: "gmp",
    manual: "mpfr",
  },
  mpc: { packages: "libmpc-dev", headers: "mpc.h", uses: "gmp mpfr" },
  zlib: { packages: "zlib1g-dev", headers: "zlib.h" },
  zstd: { packages: "libzstd-dev", headers: "zstd.h" },
  bzip2: { packages: "libbz2-dev", headers: "bzlib.h" },
  curl: {
    packages: "libcurl4-openssl-dev",
    headers: "curl/",
    extra: "curl/curl.h",
  },
  openssl: {
    packages: "libssl-dev",
    headers: "openssl/",
    extra: `openssl/aes.h openssl/bio.h openssl/bn.h openssl/crypto.h
      openssl/dh.h openssl/ec.h openssl/err.h openssl/evp.h openssl/hmac.h
      openssl/md5.h openssl/pem.h openssl/rand.h openssl/rsa.h openssl/sha.h
      openssl/ssl.h openssl/x509.h openssl/x509v3.h`,
  },
  sodium: { packages: "libsodium-dev", headers: "sodium.h" },
  ncurses: {
    packages: "libncurses-dev",
    headers: "ncurses.h curses.h panel.h menu.h form.h",
  },
  readline: {
    packages: "libreadline-dev",
    headers: "readline/readline.h readline/history.h",
  },
  sdl2: {
    packages: "libsdl2-dev libsdl2-image-dev libsdl2-ttf-dev libsdl2-mixer-dev",
    headers: "SDL2/ SDL.h SDL_image.h SDL_ttf.h SDL_mixer.h",
    extra: "SDL2/SDL.h SDL2/SDL_image.h SDL2/SDL_ttf.h SDL2/SDL_mixer.h",
    flags: "SDL2",
  },
  opengl: {
    packages: "libgl-dev libglu1-mesa-dev libglut-dev",
    headers: "GL/ glad/",
    extra: "GL/gl.h GL/glext.h GL/glu.h GL/freeglut.h",
  },
  glfw: { packages: "libglfw3-dev", headers: "GLFW/glfw3.h", uses: "opengl" },
  png: { packages: "libpng-dev", headers: "png.h" },
  jpeg: { packages: "libjpeg-turbo8-dev", headers: "jpeglib.h" },
  gsl: { packages: "libgsl-dev", headers: "gsl/", extra: "gsl/*" },
  fftw: { packages: "libfftw3-dev", headers: "fftw3.h" },
  libuv: { packages: "libuv1-dev", headers: "uv.h" },
  libxml2: {
    packages: "libxml2-dev libicu-dev",
    headers: "libxml/",
    extra: `libxml/parser.h libxml/tree.h libxml/xpath.h libxml/xpathInternals.h
      libxml/xmlreader.h libxml/xmlwriter.h libxml/HTMLparser.h
      libxml/HTMLtree.h libxml/xmlschemas.h libxml/uri.h`,
    flags: "libxml2",
  },
  jansson: { packages: "libjansson-dev", headers: "jansson.h" },
  pcre2: { packages: "libpcre2-dev", headers: "pcre2.h pcre2posix.h" },
  ffi: { packages: "libffi-dev", headers: "ffi.h" },
  zeromq: { packages: "libzmq3-dev", headers: "zmq.h" },
  lua: {
    packages: "liblua5.4-dev",
    headers: "lua.h lauxlib.h lualib.h",
    flags: "lua5.4",
  },
  postgresql: {
    packages: "libpq-dev",
    headers: "libpq-fe.h postgresql/libpq-fe.h",
    extra: "libpq-fe.h",
    flags: "postgresql",
  },
  mysql: {
    packages: "libmysqlclient-dev",
    headers: "mysql.h mysql/mysql.h",
    extra: "mysql/mysql.h",
  },
  check: { packages: "check", headers: "check.h" },
  cmocka: { packages: "libcmocka-dev", headers: "cmocka.h" },
};

mkdirSync(root, { recursive: true });
const packages = [
  ...new Set(Object.values(libraries).flatMap((l) => words(l.packages))),
];
const files = () => readdirSync(root).filter((name) => name.endsWith(".deb"));
if (!files().length) run("apt-get", ["download", ...packages], { cwd: root });
for (const file of files()) run("dpkg", ["-x", file, "."], { cwd: root });

const include = join(root, "usr/include");
const search = (flags = "") =>
  ["usr/include/x86_64-linux-gnu", ...words("usr/include " + flags)]
    .map((folder, i) => (i < 2 ? folder : "usr/include/" + folder))
    .flatMap((folder) => ["-I", join(root, folder)]);

// (With -isystem, Clang would leave out names such as __gmpz_init.)

// What Clang would suggest inside a function that has these includes. That
// covers functions and macros with parameters, as in Clover's parameters.mjs.
function suggestions(headers, flags) {
  const lines = headers.map((name) => `#include <${name}>`);
  const file = join(tmpdir(), `signatures-${process.pid}.c`);
  writeFileSync(
    file,
    `#define _GNU_SOURCE\n#define GL_GLEXT_PROTOTYPES\n#define PCRE2_CODE_UNIT_WIDTH 8\n#define MYSQL_NO_DEPRECATED\n` +
      `#include <stdarg.h>\n#include <stddef.h>\n#include <stdint.h>\n#include <stdio.h>\n#include <setjmp.h>\n` +
      `${lines.join("\n")}\nvoid clover_query(void){\n\n}\n`,
  );
  const args = ["-std=gnu17", "-w", ...search(flags)];
  const row = 9 + lines.length + 2;
  try {
    // Fails on a header that is missing or does not compile.
    run("clang", [...args, "-fsyntax-only", file]);
    const rows = run("clang", [
      ...args,
      "-fsyntax-only",
      "-Xclang",
      "-code-completion-macros",
      "-Xclang",
      `-code-completion-at=${file}:${row}:1`,
      file,
    ]);
    return { rows, macros: run("clang", [...args, "-E", "-dM", file]) };
  } finally {
    rmSync(file);
  }
}

const normalize = (text) =>
  text
    .replace(/\s+_(?:Nonnull|Nullable|Null_unspecified)\b/g, "")
    .replace(/\b__(\w+?)_t\b/g, "$1_t")
    .replace(/\b(?:__gnuc_va_list|__va_list_tag \*)/g, "va_list")
    .replace(/\b__(?:restrict|const)\b/g, (word) => word.slice(2))
    .replace(/\s+/g, " ")
    .trim();

const typeWords =
  /^(?:char|short|long|unsigned|signed|int|void|bool|_Bool|double|float|restrict|const|volatile|struct|enum|union|FILE|\w+_t)$/;
function slot(text) {
  let shown = normalize(text);
  if (shown === "...") return ["...", ""];
  const name =
    /\(\s*\*\s*(?:const |restrict )?(\w+)\)/.exec(shown)?.[1] ??
    // One word alone is a type, or the name of a macro's parameter.
    (/[\s*]/.test(shown)
      ? /[\s*](\w+)(?:\[[^\]]*\])*$/.exec(shown)?.[1]
      : undefined);
  // "const mpfr_ptr" and "struct stat" are types without a name.
  const unnamed = /^(?:(?:const|volatile|struct|enum|union) )+\w+$/.test(shown);
  if (!name || unnamed || typeWords.test(name)) return [shown, ""];
  // glibc writes __path so that a macro named path cannot break its header.
  const plain = name.replace(/^_+/, "") || name;
  shown = shown.replace(new RegExp(`\\b${name}\\b(?!.*\\b${name}\\b)`), plain);
  return [shown, plain];
}

const split = (text) => {
  const parts = [""];
  let depth = 0;
  for (const letter of text) {
    if (letter === "(") depth++;
    if (letter === ")") depth--;
    if (letter === "," && !depth) parts.push("");
    else parts[parts.length - 1] += letter;
  }
  return parts.map((part) => part.trim()).filter(Boolean);
};

function read({ rows, macros }) {
  const table = new Map();
  for (const row of rows.split("\n")) {
    const match =
      /^COMPLETION: ([A-Za-z_]\w*) : (?:\[#(.+?)#\])?\1\((.*)\)$/.exec(row);
    if (!match) continue;
    const [, name, result, parameters] = match;
    const slots = [...parameters.matchAll(/<#(.*?)#>/g)].flatMap(([, text]) =>
      text.split(/, (?=\.\.\.$)/).map((part) =>
        // The parameters of a macro have a name and no type.
        result ? slot(part) : part === "..." ? ["...", ""] : [part, part],
      ),
    );
    // A function wins over the macro that replaces it: it has types.
    if (result || !table.has(name))
      table.set(name, [result ? normalize(result) : "", slots]);
  }
  // GMP and others give functions their public name with a macro.
  for (const [, alias, target] of macros.matchAll(/^#define (\w+) (\w+)\s*$/gm))
    if (table.has(target) && !table.has(alias))
      table.set(alias, table.get(target));
  return table;
}

// The manual writes: " -- Function: int mpfr_add (mpfr_t ROP, mpfr_t OP1)".
function readManual(name) {
  const folder = join(root, "usr/share/info");
  const text = readdirSync(folder)
    .filter((file) => file.startsWith(name + ".info"))
    .map((file) => gunzipSync(readFileSync(join(folder, file))).toString())
    .join("\n");
  const table = new Map();
  for (const match of text.matchAll(
    /^ -- (?:Function|Macro): ([^(\n]*?[\s*])(\w+)\s+\(((?:[^()]|\([^()]*\))*)\)/gm,
  )) {
    const [, result, fn, parameters] = match;
    const slots = split(parameters.replace(/\s+/g, " "))
      .filter((part) => part !== "void")
      .map((part) =>
        slot(
          part
            .replace(/[…]/g, "...")
            // Names are printed in capitals.
            .replace(
              /[A-Z][A-Z0-9_]*(?=(?:\s*\[[^\]]*\]|\))*(?:\([^)]*\))?$)/,
              (word) => word.toLowerCase(),
            ),
        ),
      );
    table.set(fn, [normalize(result), slots]);
  }
  return table;
}

const listed = (library) => {
  const names = words(library.extra ?? library.headers);
  return names.flatMap((name) =>
    name.endsWith("/*")
      ? readdirSync(join(include, name.slice(0, -2)))
          .filter((file) => file.endsWith(".h"))
          .map((file) => name.slice(0, -1) + file)
      : name,
  );
};

const standard = read(
  suggestions(
    words(
      `assert.h complex.h ctype.h errno.h fenv.h float.h inttypes.h limits.h
       locale.h math.h setjmp.h stdalign.h stdatomic.h stdbool.h stdlib.h
       string.h time.h uchar.h wchar.h wctype.h`,
    ),
  ),
);
rmSync("signatures", { recursive: true, force: true });
mkdirSync("signatures");
const tables = {};
const headers = {};
for (const [id, library] of Object.entries(libraries)) {
  const table = read(suggestions(listed(library), library.flags));
  if (library.manual)
    for (const [name, signature] of readManual(library.manual))
      if (table.has(name)) table.set(name, signature);
  tables[id] = table;
  // Its headers include others, whose functions are in their own entry.
  const known = [
    standard,
    ...(id === "posix" ? [] : [tables.posix]),
    ...words(library.uses ?? "").map((other) => tables[other]),
  ];
  const entries = [...table]
    .filter(
      ([name]) =>
        !name.startsWith("_") && !known.some((other) => other?.has(name)),
    )
    .sort(([a], [b]) => (a < b ? -1 : 1));
  if (!entries.length) throw Error("No functions found in " + id);
  // One function in each line, so that an update shows what changed.
  const text = `{\n${entries
    .map((entry) => entry.map((part) => JSON.stringify(part)).join(":"))
    .join(",\n")}\n}\n`;
  writeFileSync(`signatures/${id}.json`, text);
  headers[id] = {
    headers: words(library.headers),
    uses: library.uses ? words(library.uses) : [],
  };
  const named = entries.filter(([, [, s]]) =>
    s.every(([t, n]) => n || t === "..."),
  );
  console.log(
    `${id}: ${entries.length} functions, ${named.length} with every name, ${Math.round(text.length / 1024)} KB`,
  );
}
writeFileSync(
  "signatures/headers.json",
  JSON.stringify(headers, null, 2) + "\n",
);
