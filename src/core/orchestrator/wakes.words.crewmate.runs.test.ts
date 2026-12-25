/**
 * The words of the wakes a crewmate hears about its heavy runs and the memory its programs
 * hold (INF-2625's plan, the wakes row; `tests/helpers/wakeWords.ts` says why), byte for byte.
 */

import {
  type CrewmateRunsWakeKind,
  pinWakeWords,
  type WordsCases,
} from "../../../tests/helpers/wakeWords";

const CASES: WordsCases<CrewmateRunsWakeKind> = {
  // INF-11418: a lab run's demand and run time from a line journal, with a quiet stretch added.
  "heavy-run-quiet": [
    {
      name: "a run that has a saved admission time, with many waiting",
      wake: {
        facts: {
          kind: "heavy-run-quiet",
          label: "Mac mini",
          hold: "32bfca7f-d888-459c-89b7-fe6e0e183810",
          demand: { cpu: 1, memoryBytes: 2_576_980_378 },
          quietMs: 600_000,
          runningMs: 5_700_000,
          waiting: 36,
        },
      },
      words:
        "Your heavy run 32bfca7f-d888-459c-89b7-fe6e0e183810 on Mac mini has used almost no processor for 10m while 36 other runs wait in its line. It holds 1 processor and 2.40 GB declared and has run 1h 35m. If its program is stuck or waiting on something that will not come, end it with `infinitary-load-axi cancel 32bfca7f-d888-459c-89b7-fe6e0e183810` and say so in your next report; if it is still making progress, leave it running. The app stopped nothing.",
    },
    {
      name: "a run with no saved admission time and one run waiting",
      wake: {
        facts: {
          kind: "heavy-run-quiet",
          label: "This computer",
          hold: "32bfca7f-d888-459c-89b7-fe6e0e183810",
          demand: { cpu: 4, memoryBytes: 8 * 1024 ** 3 },
          quietMs: 660_000,
          waiting: 1,
        },
      },
      words:
        "Your heavy run 32bfca7f-d888-459c-89b7-fe6e0e183810 on This computer has used almost no processor for 11m while 1 other run waits in its line. It holds 4 processors and 8.00 GB declared. If its program is stuck or waiting on something that will not come, end it with `infinitary-load-axi cancel 32bfca7f-d888-459c-89b7-fe6e0e183810` and say so in your next report; if it is still making progress, leave it running. The app stopped nothing.",
    },
  ],
  // INF-17878: the voice run of SCR-3109 past four times its ask, and the captain's "like asking
  // for 2 and using 8".
  "heavy-run-over-ask": [
    {
      name: "a Mac run whose crewmate waited on it",
      wake: {
        facts: {
          kind: "heavy-run-over-ask",
          label: "MacBook Pro",
          hold: "a6e8e1e1-dbb5-4011-91a1-3c13579224e0",
          demand: { cpu: 4, memoryBytes: 9_437_184_000 },
          use: {
            resource: "memory",
            times: 2,
            heldBytes: 36 * 1024 ** 3,
            footprint: true,
            overMs: 60_000,
          },
          moved: true,
        },
      },
      words:
        "Your heavy run a6e8e1e1-dbb5-4011-91a1-3c13579224e0 on MacBook Pro has held at least 35.16 GB for 1m and holds 36.00 GB now, graphics and compressed memory included. You declared 8.79 GB. That is at least 4 times your ask, so other work there can run short of memory. If the run was not meant to grow this far, such as a cache with no limit or more workers than you planned, stop it with `infinitary-load-axi cancel a6e8e1e1-dbb5-4011-91a1-3c13579224e0` and start it again with a limit of its own; on a Mac, `taskpolicy -m <MiB>` before the program ends that program if it passes the limit. If the work needs this much, leave it running and declare that next time. Say which in your next report. The app stopped nothing. To reach you now, the app moved the command you were waiting on to the background: it keeps running, and your client tells you when it ends.",
    },
    {
      name: "a run on a computer that reads resident memory",
      wake: {
        facts: {
          kind: "heavy-run-over-ask",
          label: "Studio",
          hold: "32bfca7f-d888-459c-89b7-fe6e0e183810",
          demand: { cpu: 1, memoryBytes: 2 * 1024 ** 3 },
          use: { resource: "memory", times: 1, heldBytes: 5 * 1024 ** 3, overMs: 62_000 },
        },
      },
      words:
        "Your heavy run 32bfca7f-d888-459c-89b7-fe6e0e183810 on Studio has held at least 4.00 GB for 1m and holds 5.00 GB now. You declared 2.00 GB. That is at least 2 times your ask, so other work there can run short of memory. If the run was not meant to grow this far, such as a cache with no limit or more workers than you planned, stop it with `infinitary-load-axi cancel 32bfca7f-d888-459c-89b7-fe6e0e183810` and start it again with a limit of its own. If the work needs this much, leave it running and declare that next time. Say which in your next report. The app stopped nothing.",
    },
    {
      name: "a run averaging 8 processors on an ask of 2",
      wake: {
        facts: {
          kind: "heavy-run-over-ask",
          label: "Mac mini",
          hold: "32bfca7f-d888-459c-89b7-fe6e0e183810",
          demand: { cpu: 2, memoryBytes: 2 * 1024 ** 3 },
          use: { resource: "processors", times: 2, used: 8.04, overMs: 300_000 },
        },
      },
      words:
        "Your heavy run 32bfca7f-d888-459c-89b7-fe6e0e183810 on Mac mini has used 8.0 processors on average over the last 5m. You declared 2. That is at least 4 times your ask, so other work there slows. If the run was not meant to spread this far, such as more workers than you planned, stop it with `infinitary-load-axi cancel 32bfca7f-d888-459c-89b7-fe6e0e183810` and start it again with a limit of its own. If the work needs this many, leave it running and declare that next time. Say which in your next report. The app stopped nothing.",
    },
  ],
  // #480 (INF-11789's plan, part 2): the lab VM's 2,960,756 kB of memory gives a
  // 1,421,201,408-byte ceiling (less the 1.5 GiB reserve); a 400 MiB holder was stopped.
  "crew-memory": [
    {
      name: "the system slows a task's programs at the ceiling",
      wake: {
        facts: {
          kind: "crew-memory",
          label: "Lab VM",
          event: "held",
          program: "exec python3 /home/admin/lab/hog.py 32",
          memoryBytes: 1_279_081_267,
          ceilingBytes: 1_421_201_408,
        },
      },
      words:
        "The system is slowing your task's programs on Lab VM: together they use 1.19 GB, at the 1.32 GB memory ceiling that every task's programs share there. The largest is `exec python3 /home/admin/lab/hog.py 32`. While they stay there the system slows them rather than stopping one, so they may seem stuck. If a program is running away, end it; if the work needs this much memory, run less at once or wait for other programs to end. The app stopped nothing.",
    },
    {
      name: "the system stops a program it can name",
      wake: {
        facts: {
          kind: "crew-memory",
          label: "Lab VM",
          event: "stopped",
          program: "exec python3 /home/admin/lab/hold.py 400",
          memoryBytes: 421_527_552,
          ceilingBytes: 1_421_201_408,
        },
      },
      words:
        "The system stopped your program `exec python3 /home/admin/lab/hold.py 400` on Lab VM when memory ran out: it last used 0.39 GB, under the 1.32 GB memory ceiling that every task's programs share there. Your other programs and the app keep running, and whatever started it sees it killed by a signal (status 137 in a shell). Decide whether to run it again with less running beside it or with a smaller job, and say what you did in your next report. The app stopped nothing itself.",
    },
    {
      name: "the system stops a program it cannot name",
      wake: {
        facts: {
          kind: "crew-memory",
          label: "This computer",
          event: "stopped",
          memoryBytes: 421_527_552,
          ceilingBytes: 1_421_201_408,
        },
      },
      words:
        "The system stopped one of your programs on This computer when memory ran out: it last used 0.39 GB, under the 1.32 GB memory ceiling that every task's programs share there. Your other programs and the app keep running, and whatever started it sees it killed by a signal (status 137 in a shell). Decide whether to run it again with less running beside it or with a smaller job, and say what you did in your next report. The app stopped nothing itself.",
    },
    // #480 (INF-11789's plan, part 3): the reproduction PC's 12,287 MiB give a
    // 10,307,082,649-byte ceiling; Windows refused the hog at 10.2 GB.
    {
      name: "Windows refuses a program more memory at the ceiling",
      wake: {
        facts: {
          kind: "crew-memory",
          label: "Windows PC",
          event: "held",
          refused: true,
          program: "powershell.exe -NoProfile -File hog.ps1",
          memoryBytes: 10_281_000_000,
          ceilingBytes: 10_307_082_649,
        },
      },
      words:
        "Your program `powershell.exe -NoProfile -File hog.ps1` asked for more memory on Windows PC than the system allows your task's programs: together they use 9.57 GB, at the 9.60 GB memory ceiling that every task's programs share there. The system refused the request instead of letting it starve the app, so a program may now fail or end with an out-of-memory error. Your other programs and the app keep running. If a program is running away, end it; if the work needs this much memory, run less at once or wait for other programs to end, and say what you did in your next report. The app stopped nothing.",
    },
  ],
};

pinWakeWords("the wakes a crewmate hears about its heavy runs, byte for byte", CASES);
