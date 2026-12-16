const signIn="lineestate-admin-auth"; // storageKey in lib/content/client.ts
const mark="sanbon-owner";

/** Remembers this browser as the owner's, so its visits stay uncounted even after signing out. */
export function markOwner(){try{localStorage.setItem(mark,"1");}catch{}}

/** True in a browser that is, or once was, signed in to /admin or /visitor. */
export function isOwner():boolean{
 try{
  if(localStorage.getItem(signIn))markOwner();
  return localStorage.getItem(mark)==="1";
 }catch{return false;}
}
