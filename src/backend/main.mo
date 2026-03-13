import Array "mo:core/Array";
import Text "mo:core/Text";
import Order "mo:core/Order";

actor {
  type MenuItem = {
    name : Text;
    price : Nat;
  };

  type ContactInfo = {
    address : Text;
    phone : Text;
    email : Text;
  };

  type OpeningHours = {
    day : Text;
    openTime : Text;
    closeTime : Text;
  };

  module MenuItem {
    public func compare(item1 : MenuItem, item2 : MenuItem) : Order.Order {
      Text.compare(item1.name, item2.name);
    };
  };

  let restaurantName = "Royal Darwar";
  let tagline = "Experience the Taste of Royalty";
  let contactInfo : ContactInfo = {
    address = "123 Royal Street, Townsville";
    phone = "555-1234-567";
    email = "info@royaldarwar.com";
  };

  let menuItems : [MenuItem] = [
    { name = "Chicken Biryani"; price = 1200 },
    { name = "Mutton Korma"; price = 1500 },
    { name = "Paneer Butter Masala"; price = 900 },
    { name = "Naan"; price = 200 },
    { name = "Gulab Jamun"; price = 300 },
  ];

  let openingHours : [OpeningHours] = [
    { day = "Monday"; openTime = "10:00 AM"; closeTime = "10:00 PM" },
    { day = "Tuesday"; openTime = "10:00 AM"; closeTime = "10:00 PM" },
    { day = "Wednesday"; openTime = "10:00 AM"; closeTime = "10:00 PM" },
    { day = "Thursday"; openTime = "10:00 AM"; closeTime = "10:00 PM" },
    { day = "Friday"; openTime = "10:00 AM"; closeTime = "11:00 PM" },
    { day = "Saturday"; openTime = "10:00 AM"; closeTime = "11:00 PM" },
    { day = "Sunday"; openTime = "Closed"; closeTime = "Closed" },
  ];

  public query ({ caller }) func getRestaurantName() : async Text {
    restaurantName;
  };

  public query ({ caller }) func getTagline() : async Text {
    tagline;
  };

  public query ({ caller }) func getMenuItems() : async [MenuItem] {
    menuItems.sort();
  };

  public query ({ caller }) func getContactInfo() : async ContactInfo {
    contactInfo;
  };

  public query ({ caller }) func getOpeningHours() : async [OpeningHours] {
    openingHours;
  };
};
