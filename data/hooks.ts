export const hooksStatus = {
  network: "Xahau, not the XRP Ledger",
  xrpl: "A mainnet feature request to s1.ripple.com on Dec 15, 2026 returned no Hooks amendment. xrpl.js 5.3.0 and xrpl-py 5.2.0 have no SetHook transaction.",
  xahau:
    "Xahau's own introduction says Hooks are live on a public testnet, and that a future amendment to add them to Xahau livenet still has to be drafted. This page does not claim they are on Xahau livenet.",
};

export const hookSource = `#include <stdint.h>

#define GUARD(maxiter) _g(__LINE__, (maxiter) + 1)

extern int32_t _g(uint32_t id, uint32_t maxiter);
extern int64_t accept(uint32_t read_ptr, uint32_t read_len, int64_t error_code);
extern int64_t trace_num(uint32_t read_ptr, uint32_t read_len, int64_t number);

int64_t hook(uint32_t ctx) {
  for (int i = 0; GUARD(3), i < 3; ++i) {
    trace_num("test", 4, i);
  }
  accept(0, 0, 0);
  return 0;
}
`;

export const setHookJs = `// Transaction shape from the Xahau SetHook docs.
// Not an xrpl.js call. xrpl.js has no SetHook type.
{
  TransactionType: "SetHook",
  Account: account,
  Hooks: [
    {
      Hook: {
        CreateCode: wasmHex,
        HookOn: hookOnHex,
        HookNamespace: namespaceHex,
        HookApiVersion: 0,
      },
    },
  ],
}
`;

export const setHookPy = `# Same SetHook fields, as a dict. Not an xrpl-py class.
{
    "TransactionType": "SetHook",
    "Account": account,
    "Hooks": [
        {
            "Hook": {
                "CreateCode": wasm_hex,
                "HookOn": hook_on_hex,
                "HookNamespace": namespace_hex,
                "HookApiVersion": 0,
            }
        }
    ],
}
`;

export const apiFns = [
  {
    name: "accept",
    href: "https://xahau.network/docs/hooks/functions/control/accept/",
    detail: "End the hook as success, commit state, submit emitted transactions, and let the originating transaction continue. C signature: accept(read_ptr, read_len, error_code). The return string is at most 32 bytes.",
  },
  {
    name: "rollback",
    href: "https://xahau.network/docs/hooks/functions/control/rollback/",
    detail: "End the hook as a reject. State changes and emit() transactions are discarded. The originating transaction fails with tecHOOK_REJECTED and a fee is still charged.",
  },
  {
    name: "float_compare",
    href: "https://xahau.network/docs/hooks/functions/float/float_compare/",
    detail: "Compare two XFL numbers. Modes are COMPARE_EQUAL (1), COMPARE_LESS (2), and COMPARE_GREATER (4). Check the return is exactly 1. A negative value is an error, not a true comparison.",
  },
  {
    name: "state / state_set",
    href: "https://xahau.network/docs/hooks/concepts/state-management/",
    detail: "Hook state is small data stored on the ledger for that hook, read with state and written with state_set. It is not an EVM storage slot.",
  },
];

export const hookGotchas = [
  {
    title: "Not EVM, and not C++",
    summary:
      "A hook is C, compiled to one WebAssembly module. It exports hook and, optionally, cbak. It imports only Hooks API functions, including _g (guard). There is no heap. It is deliberately not Turing-complete. Solidity, the EVM, and a C++ contract do not deploy here.",
  },
  {
    title: "Fees are not gas",
    summary:
      "Creating a hook costs 500 drops per byte of new wasm, so 1 KiB costs 0.5 XAH. Execution is 1 drop per wasm instruction in the worst-case path of hook or cbak, paid by the originating transaction. The docs tell you to ask the fee command with an unsigned tx_blob before you sign. Do not copy a sample fee.",
  },
  {
    title: "xrpl.js will not install it",
    summary:
      "SetHook is a Xahau transaction. xrpl.js 5.3.0 and xrpl-py 5.2.0 do not define it. Xahau's client-library page names xahau.js and xahau-py. The xahau.js README that is published today is the xrpl.js readme and does not document a SetHook helper, so this page shows the transaction fields instead of inventing a call.",
  },
];
