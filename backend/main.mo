import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  // Persistent book state
  let bookEntries = Map.empty<Text, BookEntry>();

  type BookEntry = {
    id : Text;
    title : Text;
    author : Text;
    coverImageURL : ?Text;
    dateRead : Text;
    summary : Text;
    personalReview : Text;
    ageRange : Text;
    isPublished : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // ── User profile functions ──────────────────────────────────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can get profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // ── Book entry admin functions ──────────────────────────────────────────────

  public shared ({ caller }) func createBookEntry(
    id : Text,
    title : Text,
    author : Text,
    coverImageURL : ?Text,
    dateRead : Text,
    summary : Text,
    personalReview : Text,
    ageRange : Text,
    isPublished : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can create book entries");
    };

    let entry : BookEntry = {
      id;
      title;
      author;
      coverImageURL;
      dateRead;
      summary;
      personalReview;
      ageRange;
      isPublished;
    };
    bookEntries.add(id, entry);
  };

  public shared ({ caller }) func updateBookEntry(
    id : Text,
    title : Text,
    author : Text,
    coverImageURL : ?Text,
    dateRead : Text,
    summary : Text,
    personalReview : Text,
    ageRange : Text,
    isPublished : Bool,
  ) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update book entries");
    };

    switch (bookEntries.get(id)) {
      case (null) {
        Runtime.trap("Book entry not found");
      };
      case (?_) {
        let updatedEntry : BookEntry = {
          id;
          title;
          author;
          coverImageURL;
          dateRead;
          summary;
          personalReview;
          ageRange;
          isPublished;
        };
        bookEntries.add(id, updatedEntry);
      };
    };
  };

  public shared ({ caller }) func deleteBookEntry(id : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete book entries");
    };

    if (not bookEntries.containsKey(id)) {
      Runtime.trap("Book entry not found");
    };

    bookEntries.remove(id);
  };

  // ── Book entry read functions ───────────────────────────────────────────────

  // Returns a published entry to anyone, or any entry (including drafts) to admins.
  public query ({ caller }) func getBookEntry(id : Text) : async ?BookEntry {
    switch (bookEntries.get(id)) {
      case (null) { null };
      case (?entry) {
        if (entry.isPublished or AccessControl.isAdmin(accessControlState, caller)) {
          ?entry;
        } else {
          null;
        };
      };
    };
  };

  // Returns all published entries to anyone.
  public query func getAllPublishedEntries() : async [BookEntry] {
    let publishedList = List.empty<BookEntry>();
    for ((_, entry) in bookEntries.entries()) {
      if (entry.isPublished) {
        publishedList.add(entry);
      };
    };
    publishedList.toArray();
  };

  // Returns all entries (including drafts) to admins only.
  public query ({ caller }) func getAllEntriesForAdmin() : async [BookEntry] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can view all entries");
    };

    let allEntriesList = List.empty<BookEntry>();
    for ((_, entry) in bookEntries.entries()) {
      allEntriesList.add(entry);
    };
    allEntriesList.toArray();
  };
};
