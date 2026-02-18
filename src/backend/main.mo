import Text "mo:core/Text";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";

actor {
  type ProgramHour = { #p100; #p200; #p300; #p500 };

  type School = {
    id : Nat;
    name : Text;
    city : Text;
    stateOrProvince : Text;
    country : Text;
    programHours : [ProgramHour];
  };

  let schools = Map.empty<Nat, School>();
  var nextId = 0;

  // Initialize with initial dataset
  let initialSchools : [School] = [
    {
      id = 0;
      name = "Ananda Yoga School";
      city = "Rishikesh";
      stateOrProvince = "Uttarakhand";
      country = "India";
      programHours = [#p200, #p300, #p500];
    },
    {
      id = 1;
      name = "Divine Light Yoga";
      city = "Goa";
      stateOrProvince = "Goa";
      country = "India";
      programHours = [#p100, #p200];
    },
    {
      id = 2;
      name = "Shanti Yoga Peeth";
      city = "Dharamshala";
      stateOrProvince = "Himachal Pradesh";
      country = "India";
      programHours = [#p200, #p500];
    },
  ];

  for (school in initialSchools.values()) {
    schools.add(school.id, school);
  };
  nextId := initialSchools.size();

  public query ({ caller }) func getAllSchools() : async [School] {
    schools.values().toArray().sort(
      func(school1, school2) {
        Nat.compare(school1.id, school2.id);
      }
    );
  };

  public query ({ caller }) func getSchoolById(id : Nat) : async ?School {
    schools.get(id);
  };

  public query ({ caller }) func filterSchoolsByProgramHour(programHour : ProgramHour) : async [School] {
    schools.values().toArray().filter(
      func(school) {
        school.programHours.find(func(ph) { ph == programHour }) != null;
      }
    ).sort(
      func(school1, school2) {
        Nat.compare(school1.id, school2.id);
      }
    );
  };

  public query ({ caller }) func searchSchoolsByName(searchText : Text) : async [School] {
    let lowerSearch = searchText.toLower();
    schools.values().toArray().filter(
      func(school) {
        school.name.toLower().contains(#text lowerSearch);
      }
    ).sort(
      func(school1, school2) {
        Nat.compare(school1.id, school2.id);
      }
    );
  };

  public shared ({ caller }) func addSchool(
    name : Text,
    city : Text,
    stateOrProvince : Text,
    country : Text,
    programHours : [ProgramHour],
  ) : async Nat {
    let school : School = {
      id = nextId;
      name;
      city;
      stateOrProvince;
      country;
      programHours;
    };
    schools.add(nextId, school);
    nextId += 1;
    school.id;
  };
};
