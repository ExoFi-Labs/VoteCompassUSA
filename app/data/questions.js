// 40 political alignment questions covering various topics
// Each question has party position scores (-2 to +2) for:
// Democratic Party, Republican Party, Libertarian Party, Green Party

export const questions = [
  // Public Policy & Economics
  {
    id: 1,
    statement: "There should be a legal limit on how much landlords can increase rent per year.",
    category: "Public Policy",
    parties: {
      democratic: 1.5,
      republican: -1.5,
      libertarian: -2,
      green: 2
    }
  },
  {
    id: 2,
    statement: "The federal minimum wage should be increased to $15 per hour or higher.",
    category: "Economics",
    parties: {
      democratic: 2,
      republican: -1.5,
      libertarian: -2,
      green: 2
    }
  },
  {
    id: 3,
    statement: "Large corporations should pay higher tax rates than small businesses.",
    category: "Economics",
    parties: {
      democratic: 1.5,
      republican: -1,
      libertarian: -2,
      green: 2
    }
  },
  {
    id: 4,
    statement: "The government should provide universal basic income to all citizens.",
    category: "Social Services",
    parties: {
      democratic: 0.5,
      republican: -2,
      libertarian: -2,
      green: 1.5
    }
  },
  {
    id: 5,
    statement: "Free trade agreements generally benefit the U.S. economy.",
    category: "Economics",
    parties: {
      democratic: 0.5,
      republican: 0.5,
      libertarian: 2,
      green: -1
    }
  },
  
  // Healthcare
  {
    id: 6,
    statement: "Healthcare should be a universal right provided by the government.",
    category: "Healthcare",
    parties: {
      democratic: 2,
      republican: -2,
      libertarian: -2,
      green: 2
    }
  },
  {
    id: 7,
    statement: "The Affordable Care Act (Obamacare) should be expanded, not repealed.",
    category: "Healthcare",
    parties: {
      democratic: 2,
      republican: -2,
      libertarian: -1.5,
      green: 1.5
    }
  },
  {
    id: 8,
    statement: "Prescription drug prices should be regulated by the government.",
    category: "Healthcare",
    parties: {
      democratic: 2,
      republican: -1,
      libertarian: -2,
      green: 2
    }
  },
  
  // Education
  {
    id: 9,
    statement: "Public colleges and universities should be tuition-free for all students.",
    category: "Education",
    parties: {
      democratic: 1.5,
      republican: -2,
      libertarian: -2,
      green: 2
    }
  },
  {
    id: 10,
    statement: "School choice and voucher programs should be expanded.",
    category: "Education",
    parties: {
      democratic: -1.5,
      republican: 2,
      libertarian: 1.5,
      green: -2
    }
  },
  {
    id: 11,
    statement: "Critical race theory should be taught in public schools.",
    category: "Education",
    parties: {
      democratic: 1,
      republican: -2,
      libertarian: -0.5,
      green: 1.5
    }
  },
  
  // Civil Rights & Social Issues
  {
    id: 12,
    statement: "Abortion should be legal and accessible in all states.",
    category: "Civil Rights",
    parties: {
      democratic: 2,
      republican: -2,
      libertarian: 0.5,
      green: 2
    }
  },
  {
    id: 13,
    statement: "Same-sex marriage should remain legal nationwide.",
    category: "Civil Rights",
    parties: {
      democratic: 2,
      republican: -1.5,
      libertarian: 2,
      green: 2
    }
  },
  {
    id: 14,
    statement: "Transgender individuals should be allowed to use bathrooms matching their gender identity.",
    category: "Civil Rights",
    parties: {
      democratic: 2,
      republican: -2,
      libertarian: 1,
      green: 2
    }
  },
  {
    id: 15,
    statement: "Affirmative action programs should be maintained to promote diversity.",
    category: "Civil Rights",
    parties: {
      democratic: 1.5,
      republican: -2,
      libertarian: -1.5,
      green: 1
    }
  },
  {
    id: 16,
    statement: "Police departments should receive less funding and be reformed.",
    category: "Civil Rights",
    parties: {
      democratic: 1,
      republican: -2,
      libertarian: -0.5,
      green: 1.5
    }
  },
  {
    id: 17,
    statement: "The death penalty should be abolished.",
    category: "Civil Rights",
    parties: {
      democratic: 1,
      republican: -1.5,
      libertarian: -0.5,
      green: 2
    }
  },
  
  // Environment
  {
    id: 18,
    statement: "Climate change is a serious threat that requires immediate government action.",
    category: "Environment",
    parties: {
      democratic: 2,
      republican: -1.5,
      libertarian: -0.5,
      green: 2
    }
  },
  {
    id: 19,
    statement: "The U.S. should rejoin the Paris Climate Agreement.",
    category: "Environment",
    parties: {
      democratic: 2,
      republican: -1.5,
      libertarian: -1,
      green: 2
    }
  },
  {
    id: 20,
    statement: "Fossil fuel production should be significantly reduced.",
    category: "Environment",
    parties: {
      democratic: 1.5,
      republican: -2,
      libertarian: -1,
      green: 2
    }
  },
  {
    id: 21,
    statement: "Renewable energy should receive substantial government subsidies.",
    category: "Environment",
    parties: {
      democratic: 2,
      republican: -1,
      libertarian: -1.5,
      green: 2
    }
  },
  
  // National Security & Immigration
  {
    id: 22,
    statement: "The U.S. should have stricter border controls and immigration policies.",
    category: "National Security",
    parties: {
      democratic: -1.5,
      republican: 2,
      libertarian: -1,
      green: -2
    }
  },
  {
    id: 23,
    statement: "Undocumented immigrants should have a path to citizenship.",
    category: "National Security",
    parties: {
      democratic: 2,
      republican: -1.5,
      libertarian: 0.5,
      green: 1.5
    }
  },
  {
    id: 24,
    statement: "The U.S. should reduce its military spending.",
    category: "National Security",
    parties: {
      democratic: 0.5,
      republican: -2,
      libertarian: 1,
      green: 2
    }
  },
  {
    id: 25,
    statement: "The U.S. should maintain a strong military presence around the world.",
    category: "National Security",
    parties: {
      democratic: 0,
      republican: 2,
      libertarian: -1.5,
      green: -2
    }
  },
  {
    id: 26,
    statement: "Gun control laws should be stricter and more comprehensive.",
    category: "National Security",
    parties: {
      democratic: 2,
      republican: -2,
      libertarian: -2,
      green: 1.5
    }
  },
  
  // Governance & Leadership
  {
    id: 27,
    statement: "The Electoral College should be abolished in favor of popular vote.",
    category: "Governance",
    parties: {
      democratic: 1.5,
      republican: -1.5,
      libertarian: 0.5,
      green: 1
    }
  },
  {
    id: 28,
    statement: "Term limits should be imposed on members of Congress.",
    category: "Governance",
    parties: {
      democratic: 0.5,
      republican: 1.5,
      libertarian: 2,
      green: 1
    }
  },
  {
    id: 29,
    statement: "Campaign finance reform is needed to reduce the influence of money in politics.",
    category: "Governance",
    parties: {
      democratic: 1.5,
      republican: 0,
      libertarian: 0.5,
      green: 2
    }
  },
  {
    id: 30,
    statement: "The federal government should have more power relative to state governments.",
    category: "Governance",
    parties: {
      democratic: 1,
      republican: -1.5,
      libertarian: -2,
      green: 0.5
    }
  },
  
  // Social Services
  {
    id: 31,
    statement: "Social Security benefits should be expanded.",
    category: "Social Services",
    parties: {
      democratic: 1.5,
      republican: -1,
      libertarian: -1.5,
      green: 1.5
    }
  },
  {
    id: 32,
    statement: "Welfare programs should be more generous and accessible.",
    category: "Social Services",
    parties: {
      democratic: 1.5,
      republican: -2,
      libertarian: -2,
      green: 1.5
    }
  },
  {
    id: 33,
    statement: "The government should provide more support for affordable housing.",
    category: "Social Services",
    parties: {
      democratic: 2,
      republican: -1,
      libertarian: -1.5,
      green: 2
    }
  },
  
  // Additional Topics
  {
    id: 34,
    statement: "Marijuana should be legalized at the federal level.",
    category: "Public Policy",
    parties: {
      democratic: 1.5,
      republican: -1,
      libertarian: 2,
      green: 2
    }
  },
  {
    id: 35,
    statement: "The U.S. should adopt a single-payer healthcare system.",
    category: "Healthcare",
    parties: {
      democratic: 1.5,
      republican: -2,
      libertarian: -2,
      green: 2
    }
  },
  {
    id: 36,
    statement: "Tax cuts for the wealthy stimulate economic growth.",
    category: "Economics",
    parties: {
      democratic: -1.5,
      republican: 2,
      libertarian: 1.5,
      green: -2
    }
  },
  {
    id: 37,
    statement: "The government should regulate big tech companies more strictly.",
    category: "Public Policy",
    parties: {
      democratic: 1,
      republican: 0.5,
      libertarian: -2,
      green: 1.5
    }
  },
  {
    id: 38,
    statement: "The U.S. should prioritize renewable energy over fossil fuels.",
    category: "Environment",
    parties: {
      democratic: 2,
      republican: -1.5,
      libertarian: -0.5,
      green: 2
    }
  },
  {
    id: 39,
    statement: "Voting should be made easier with automatic registration and mail-in ballots.",
    category: "Governance",
    parties: {
      democratic: 2,
      republican: -1,
      libertarian: 0.5,
      green: 1.5
    }
  },
  {
    id: 40,
    statement: "The federal government should play a larger role in regulating the economy.",
    category: "Economics",
    parties: {
      democratic: 1.5,
      republican: -1.5,
      libertarian: -2,
      green: 1
    }
  }
];

export const parties = {
  democratic: {
    name: "Democratic Party",
    color: "#0066CC",
    description: "Center-left party focused on social justice, environmental protection, and government programs."
  },
  republican: {
    name: "Republican Party",
    color: "#CC0000",
    description: "Center-right party emphasizing free markets, traditional values, and limited government."
  },
  libertarian: {
    name: "Libertarian Party",
    color: "#FFD700",
    description: "Party advocating for maximum individual liberty and minimal government intervention."
  },
  green: {
    name: "Green Party",
    color: "#00AA00",
    description: "Progressive party focused on environmentalism, social justice, and grassroots democracy."
  }
};

