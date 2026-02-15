const DECLARATIONS = [
  {
    fatherParent: {
      id: "698df571f777831eee1fcb37",
      firstName: "Rachael",
      lastName: "Barbra",
      email: "barbrakinney@printspan.com",
      phone: "+1 (948) 495-2600",
      address: "576 Preston Court, Mappsville, Federated States Of Micronesia, 9241"
    },
    motherParent: {
      id: "698df5711954aabff74234e1",
      firstName: "June",
      lastName: "Savage",
      email: "savagekinney@printspan.com",
      phone: "+1 (959) 595-2869",
      address: "688 Crosby Avenue, Lynn, Indiana, 9675"
    },
    child: {
      id: "698df57122f736880afeb8e5",
      firstName: "Contreras",
      lastName: "Kemp",
      gender: "male",
      birthDate: "2025-07-27T01:57:06 -01:00"
    },
    registered: "2014-11-30T12:06:26 -01:00",
    others: "pariatur laborum est pariatur non consequat tempor aute ea dolore laboris irure minim sit tempor proident consectetur aute reprehenderit minim excepteur irure minim consequat in labore nostrud laboris sint proident"
  },
  {
    fatherParent: {
      id: "698df5710098492994f007e6",
      firstName: "Winters",
      lastName: "Misty",
      email: "mistykinney@printspan.com",
      phone: "+1 (850) 593-2638",
      address: "514 Wythe Avenue, Loveland, Puerto Rico, 5140"
    },
    motherParent: {
      id: "698df571b6aae10d9ebbbdf7",
      firstName: "Espinoza",
      lastName: "Francesca",
      email: "francescakinney@printspan.com",
      phone: "+1 (841) 463-2674",
      address: "812 Ridgecrest Terrace, Yardville, Connecticut, 6956"
    },
    child: {
      id: "698df57119f17d727ba48096",
      firstName: "Morrow",
      lastName: "Weaver",
      gender: "male",
      birthDate: "2015-11-15T04:21:12 -01:00"
    },
    registered: "2021-10-28T08:52:56 -01:00",
    others: "ad pariatur reprehenderit proident excepteur dolore ea voluptate commodo anim nulla fugiat labore magna eu enim duis ex aliquip qui consequat quis dolor nisi esse nostrud ullamco fugiat ad excepteur"
  },
  {
    fatherParent: {
      id: "698df5712a19b2e3e9b738da",
      firstName: "Lacy",
      lastName: "Lindsey",
      email: "lindseykinney@printspan.com",
      phone: "+1 (913) 457-2429",
      address: "927 Ovington Court, Columbus, Arizona, 2294"
    },
    motherParent: {
      id: "698df571e91694d699cd7d17",
      firstName: "Kerr",
      lastName: "Polly",
      email: "pollykinney@printspan.com",
      phone: "+1 (833) 483-2253",
      address: "202 Clermont Avenue, Hondah, Kentucky, 4689"
    },
    child: {
      id: "698df5710c2cdf737e859d42",
      firstName: "Renee",
      lastName: "Briggs",
      gender: "male",
      birthDate: "2018-07-05T10:26:03 -01:00"
    },
    registered: "2020-12-01T12:30:08 -01:00",
    others: "aliquip voluptate culpa dolor ipsum ex id culpa est esse non consectetur non fugiat pariatur consectetur eiusmod esse nisi magna excepteur proident sit non quis ex ea sint sit est"
  },
  {
    fatherParent: {
      id: "698df5718bacb1a384daf171",
      firstName: "Eva",
      lastName: "Humphrey",
      email: "humphreykinney@printspan.com",
      phone: "+1 (828) 597-2906",
      address: "778 Brighton Court, Falconaire, American Samoa, 2661"
    },
    motherParent: {
      id: "698df57101d081f7ef01dd20",
      firstName: "Bowman",
      lastName: "Ruth",
      email: "ruthkinney@printspan.com",
      phone: "+1 (875) 561-2112",
      address: "672 Newel Street, Coultervillle, Texas, 6251"
    },
    child: {
      id: "698df5715bb90733e971b198",
      firstName: "Moon",
      lastName: "Kidd",
      gender: "male",
      birthDate: "2021-07-08T06:05:31 -01:00"
    },
    registered: "2014-04-21T09:27:11 -01:00",
    others: "eu labore duis et sit proident exercitation quis eiusmod ut minim sit ex cillum ad voluptate id sit qui anim sit minim commodo culpa exercitation fugiat fugiat aute consectetur deserunt"
  },
  {
    fatherParent: {
      id: "698df571e8c2072747de859e",
      firstName: "Cooke",
      lastName: "Mccall",
      email: "mccallkinney@printspan.com",
      phone: "+1 (845) 534-2318",
      address: "661 Eastern Parkway, Highland, West Virginia, 2571"
    },
    motherParent: {
      id: "698df5717254d481b472f6e1",
      firstName: "Ann",
      lastName: "Jeanne",
      email: "jeannekinney@printspan.com",
      phone: "+1 (935) 593-2578",
      address: "487 Mersereau Court, Kaka, Maryland, 8186"
    },
    child: {
      id: "698df5710d7f180b7471e9d7",
      firstName: "Lawson",
      lastName: "Schroeder",
      gender: "male",
      birthDate: "2023-08-19T10:40:59 -01:00"
    },
    registered: "2016-08-06T05:36:00 -01:00",
    others: "sunt velit non fugiat commodo elit veniam do minim commodo occaecat quis consequat amet ex dolor elit irure aute minim et enim officia reprehenderit sunt pariatur deserunt enim dolor minim"
  }
]

function displayDeclarations(){
    const LISTS = DECLARATIONS.map((declaration) => {
        return `
            <tr>
                <td>
                    <span>${declaration.registered}</span>
                </td>
                <td>
                    <span class="d-block">${declaration.fatherParent.firstName}</span>
                    <span class="d-block">${declaration.fatherParent.lastName}</span>
                    <span class="d-block">${declaration.fatherParent.email}</span>
                    <span class="d-block">${declaration.fatherParent.phone}</span>
                    <span class="d-block">${declaration.fatherParent.address}</span>
                </td>
                <td>
                    <span class="d-block">${declaration.motherParent.firstName}</span>
                    <span class="d-block">${declaration.motherParent.lastName}</span>
                    <span class="d-block">${declaration.motherParent.email}</span>
                    <span class="d-block">${declaration.motherParent.phone}</span>
                    <span class="d-block">${declaration.motherParent.address}</span>
                </td>
                <td>
                    <span class="d-block">${declaration.child.firstName}</span>
                    <span class="d-block">${declaration.child.lastName}</span>
                    <span class="d-block">${declaration.child.gender}</span>
                    <span class="d-block">${declaration.child.birthDate}</span>
                </td>
                <td>
                    <span>${declaration.others}</span>
                </td>
                
            </tr>
        `
    })

    console.log(LISTS);
    
    //document.getElementById("declarations").innerHTML = LISTS.join("")

    // document.getElementById("declarations").innerHTML = [
    //   `
    //     <tr>
    //     <td>Registered date</td>
    //     <td>Father Details</td>
    //     <td>Mother Details</td>
    //     <td>Child Details</td>
    //     <td>Other</td>
    //   </tr>`,
    //     ...LISTS
    // ].join("")

    document.getElementById("tbody").innerHTML = LISTS.join("")

}