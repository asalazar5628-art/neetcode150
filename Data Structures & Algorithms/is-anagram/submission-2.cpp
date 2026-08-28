class Solution {
public:
    bool isAnagram(string s, string t) {
        std::unordered_map<int, int> my_map;

        if(t.length() < s.length()){
            return false;
        }


        for(int i = 0; i < s.length(); i++){
            //if the character is already in the map
            if(my_map.find(s[i]) != my_map.end()){
                my_map.at(s[i]) = my_map.at(s[i]) + 1;
            }else{
                //the character not in the map so we set it
                my_map.insert({s[i], 1});
            }
        }

        for(int i = 0; i < t.length(); i++){
            if(my_map.find(t[i]) == my_map.end()){
                return false;
            }else{
                my_map.at(t[i]) = my_map.at(t[i]) - 1;
                if(my_map.at(t[i]) < 0){
                    return false;
                }
            }
        }
        return true;
        
    }
};
